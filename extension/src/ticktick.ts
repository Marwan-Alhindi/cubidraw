// Keeping the tasks of a drawing and one TickTick list in step, through TickTick's Open API.
// One list per file, named after the file, and flat: where a task sits in the drawing goes into its description.

export interface LocalTask {
  id: string;
  title: string;
  done: boolean;
  /** Where the task sits in the drawing, in words. */
  where: string;
}

/** What the list held for a task the last time the two were compared. `id` is the task's id in TickTick. */
export interface TaskLink {
  id: string;
  title: string;
  done: boolean;
}

export interface SyncInput {
  /** The file's name: the list is called this. */
  name: string;
  /** The list this file was tied to before, if any. */
  list?: string;
  tasks: LocalTask[];
  links: Record<string, TaskLink>;
  /** True when this editor has synced with that list before. Then a list that is gone was deleted, and its tasks with it. */
  known?: boolean;
}

export interface SyncResult {
  /** The list the file is tied to now. None when there is nothing to keep anywhere. */
  list?: string;
  links: Record<string, TaskLink>;
  /** What the drawing has to take over: a new title or state for a task, or null when the task is gone. */
  changes: Record<string, { title?: string; done?: boolean } | null>;
  /** Things that could not be done this time. The rest still went through. */
  problems: string[];
}

interface RemoteTask {
  id: string;
  projectId: string;
  title: string;
  /** 0 open, 2 completed, -1 given up. */
  status?: number;
}

interface RemoteProject {
  id: string;
  name: string;
  closed?: boolean;
  kind?: string;
}

/** TickTick said no: the token is wrong, was withdrawn, or may not do this. */
export class AuthError extends Error {}

type Fetch = (url: string, init: { method: string; headers: Record<string, string>; body?: string }) => Promise<{ status: number; ok: boolean; text(): Promise<string> }>;

export class TickTick {
  constructor(
    private readonly token: string,
    private readonly http: Fetch = fetch as unknown as Fetch,
    private readonly base = 'https://api.ticktick.com/open/v1',
  ) {}

  /** One call. Resolves to null on 404, throws AuthError on 401/403 and Error on anything else that failed. */
  private async call<T>(method: string, path: string, body?: unknown): Promise<T | null> {
    const res = await this.http(this.base + path, {
      method,
      headers: { Authorization: `Bearer ${this.token}`, ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (res.status === 401 || res.status === 403) throw new AuthError('TickTick did not accept the API token.');
    if (res.status === 404) return null;
    const text = await res.text();
    if (!res.ok) throw new Error(`TickTick answered ${res.status} to ${method} ${path}${text ? `: ${text.slice(0, 200)}` : ''}`);
    if (!text) return {} as T;
    try {
      return JSON.parse(text) as T;
    } catch {
      return {} as T;
    }
  }

  async projects(): Promise<RemoteProject[]> {
    return (await this.call<RemoteProject[]>('GET', '/project')) ?? [];
  }
  /** Whether a list is still there. "not ours" when the account may not see it (a file from someone else). */
  async listState(list: string): Promise<'there' | 'gone' | 'not ours'> {
    const res = await this.http(`${this.base}/project/${encodeURIComponent(list)}`, { method: 'GET', headers: { Authorization: `Bearer ${this.token}` } });
    if (res.status === 404) return 'gone';
    if (!res.ok) return 'not ours';
    const text = await res.text();
    try {
      return (JSON.parse(text) as { id?: string } | null)?.id ? 'there' : 'gone';
    } catch {
      return 'gone';
    }
  }
  async createProject(name: string): Promise<RemoteProject> {
    const made = await this.call<RemoteProject>('POST', '/project', { name, kind: 'TASK' });
    if (!made?.id) throw new Error(`TickTick did not make the list "${name}".`);
    return made;
  }
  /** The tasks of a list that are still open. */
  async openTasks(list: string): Promise<RemoteTask[]> {
    return (await this.call<{ tasks?: RemoteTask[] }>('GET', `/project/${encodeURIComponent(list)}/data`))?.tasks ?? [];
  }
  /** Tasks of a list that were finished (TickTick hands back at most 200). */
  async finished(list: string): Promise<RemoteTask[]> {
    return (await this.call<RemoteTask[]>('POST', '/task/completed', { projectIds: [list] })) ?? [];
  }
  task(list: string, id: string): Promise<RemoteTask | null> {
    return this.call<RemoteTask>('GET', `/project/${encodeURIComponent(list)}/task/${encodeURIComponent(id)}`);
  }
  async createTask(list: string, title: string, content: string): Promise<RemoteTask> {
    const made = await this.call<RemoteTask>('POST', '/task', { title, projectId: list, content });
    if (!made?.id) throw new Error(`TickTick did not make the task "${title}".`);
    return made;
  }
  async rename(list: string, id: string, title: string): Promise<void> {
    await this.call('POST', `/task/${encodeURIComponent(id)}`, { id, projectId: list, title });
  }
  async complete(list: string, id: string): Promise<void> {
    await this.call('POST', `/project/${encodeURIComponent(list)}/task/${encodeURIComponent(id)}/complete`);
  }
  async remove(list: string, id: string): Promise<void> {
    await this.call('DELETE', `/project/${encodeURIComponent(list)}/task/${encodeURIComponent(id)}`);
  }
}

const said = (e: unknown) => (e instanceof Error ? e.message : String(e));

/**
 * Bring the drawing's tasks and its TickTick list into step.
 *
 * Each task is compared with what both sides held last time (its link), so a change on either side is carried to the other:
 * done or not, and the title (the drawing's wins when both changed). A task removed on one side is removed on the other,
 * and deleting the whole list in TickTick removes its tasks from the drawing.
 * Tasks made straight in TickTick have no shape to sit on, so they stay there and are left alone.
 */
export async function syncTasks(api: TickTick, input: SyncInput): Promise<SyncResult> {
  const projects = await api.projects();
  let links: Record<string, TaskLink> = { ...input.links };
  const local = new Map(input.tasks.map((t) => [t.id, t]));
  const changes: SyncResult['changes'] = {};
  const problems: string[] = [];

  let list: string | undefined;
  if (input.list) {
    // archived lists may not be listed, so one that is missing is asked for by itself before it is taken to be gone
    const state = projects.some((p) => p.id === input.list) ? 'there' : await api.listState(input.list);
    if (state === 'there') list = input.list;
    else {
      // Deleted in TickTick, with everything in it: those tasks leave the drawing too. That is only safe to conclude for a
      // list this editor has used before. A list it has never seen (a file from someone else, another account) says nothing
      // about the tasks, so they are kept and treated as new.
      if (state === 'gone' && input.known) for (const taskId of Object.keys(links)) if (local.has(taskId)) changes[taskId] = null;
      links = {};
    }
  }
  const tasks = input.tasks.filter((t) => changes[t.id] !== null);
  if (!list) {
    if (!tasks.length) return { links, changes, problems };
    const same = projects.find((p) => p.name === input.name && !p.closed && (p.kind ?? 'TASK').toUpperCase() === 'TASK');
    list = (same ?? (await api.createProject(input.name))).id;
  }
  const open = new Map((await api.openTasks(list)).map((t) => [t.id, t]));

  // tasks taken out of the drawing leave the list too
  for (const [taskId, link] of Object.entries(links)) {
    if (local.has(taskId)) continue;
    try {
      await api.remove(list, link.id);
      delete links[taskId];
    } catch (e) {
      if (e instanceof AuthError) throw e;
      problems.push(`Could not remove "${link.title}" from TickTick: ${said(e)}`);
    }
  }

  // looked up once, and only when a task cannot be found: the ones finished in the list
  let finished: Set<string> | null = null;
  const wasFinished = async (id: string) => {
    if (!finished) {
      try {
        finished = new Set((await api.finished(list)).map((t) => t.id));
      } catch (e) {
        if (e instanceof AuthError) throw e;
        finished = new Set();
      }
    }
    return finished.has(id);
  };

  const taken = new Set(Object.values(links).map((l) => l.id));
  for (const t of tasks) {
    try {
      let link = links[t.id];
      if (!link) {
        // an open task of the same name that nothing is tied to yet is taken to be this one, so a second sync never doubles the list
        const twin = [...open.values()].find((r) => !taken.has(r.id) && r.title === t.title);
        if (twin) {
          link = { id: twin.id, title: twin.title, done: false };
        } else {
          const made = await api.createTask(list, t.title, t.where);
          if (t.done) await api.complete(list, made.id);
          links[t.id] = { id: made.id, title: t.title, done: t.done };
          taken.add(made.id);
          continue;
        }
        taken.add(link.id);
      }

      // where the list stands on this task now
      let remoteTitle = link.title;
      let remoteDone = link.done;
      const live = open.get(link.id);
      if (live) {
        remoteTitle = live.title;
        remoteDone = live.status !== undefined && live.status !== 0;
      } else if (!(link.done && t.done)) {
        // Not among the open ones: finished there, or deleted. TickTick still hands a deleted task back by id, looking open
        // (it sits in the trash), so "open but not in the list" means deleted, and so does a task moved to another list.
        const got = await api.task(list, link.id);
        const closed = got ? got.status !== 0 && got.status !== undefined : await wasFinished(link.id);
        if (!closed) {
          changes[t.id] = null;
          delete links[t.id];
          continue;
        }
        if (got) remoteTitle = got.title;
        remoteDone = true;
      }

      let title = t.title;
      let done = t.done;
      let remoteId = link.id;
      if (t.title !== link.title) {
        if (t.title !== remoteTitle) await api.rename(list, remoteId, t.title).catch((e) => { if (e instanceof AuthError) throw e; });
      } else if (remoteTitle !== link.title) {
        title = remoteTitle;
      }
      if (t.done !== link.done) {
        if (t.done && !remoteDone) await api.complete(list, remoteId);
        else if (!t.done && remoteDone) {
          // TickTick's API cannot reopen a finished task, so a new one takes its place
          remoteId = (await api.createTask(list, title, t.where)).id;
          taken.add(remoteId);
        }
      } else if (remoteDone !== link.done) {
        done = remoteDone;
      }
      if (title !== t.title || done !== t.done) changes[t.id] = { ...(title !== t.title ? { title } : {}), ...(done !== t.done ? { done } : {}) };
      links[t.id] = { id: remoteId, title, done };
    } catch (e) {
      if (e instanceof AuthError) throw e;
      problems.push(`"${t.title}": ${said(e)}`);
    }
  }
  return { list, links, changes, problems };
}
