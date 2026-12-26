import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { Editor } from '../editor/editor';
import { Interaction } from '../editor/interaction';
import { Renderer } from '../editor/renderer';
import { loadFonts } from '../editor/text';
import { type Host, parseScene } from '../host';
import { BottomRight, ContextMenu, Footer, Library, Welcome } from './Chrome';
import { Dialogs } from './Dialogs';
import { Panel } from './Panel';
import { TopBar } from './Toolbar';

export function App({ ed, host }: { ed: Editor; host: Host }) {
  useSyncExternalStore(ed.subscribe, ed.getVersion);
  const canvas = useRef<HTMLDivElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const sceneInput = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const r = new Renderer(el);
    ed.renderer = r;
    r.onZoom = (z) => { if (z !== ed.state.zoom) ed.setState({ zoom: z }); };
    const ix = new Interaction(ed, r, el);
    (ed as unknown as { ix: Interaction }).ix = ix;
    ed.fileKeys = host.kind !== 'vscode';
    ed.openImagePicker = () => imageInput.current?.click();
    ed.openScenePicker = () => sceneInput.current?.click();
    ed.saveSceneFile = () => {
      const blob = new Blob([JSON.stringify(ed.serialize(), null, 2)], { type: 'application/json' });
      void host.saveFile(host.sceneFileName(), blob).then((ok) => { if (!ok) ed.toast('Saving files is not available here'); });
    };
    setReady(true);
    void host.start().then(() => loadFonts()).then(() => ed.refitText());
    return () => {
      ix.dispose();
      r.dispose();
      ed.renderer = null;
    };
  }, [ed, host]);

  const s = ed.state;
  const empty = ed.elements.length === 0 && s.tool === 'selection' && !s.dialog && !ed.confirmRequest;
  return (
    <div className={`cd-app ${s.theme}`}>
      <div className="cd-canvas" ref={canvas} />
      {ready && (
        <div className="cd-ui">
          {empty && <Welcome />}
          <TopBar ed={ed} host={host} />
          <Panel ed={ed} />
          <Library ed={ed} />
          <Footer ed={ed} />
          <BottomRight ed={ed} />
          <ContextMenu ed={ed} />
          {s.toast && <div className="cd-toast" role="status">{s.toast}</div>}
          <Dialogs ed={ed} host={host} />
        </div>
      )}
      <input
        ref={imageInput}
        type="file"
        accept="image/png,image/jpeg,image/gif,image/webp,image/svg+xml"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) void ed.addImage(f);
        }}
      />
      <input
        ref={sceneInput}
        type="file"
        accept=".cubidraw,.json,application/json"
        hidden
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (!f) return;
          const scene = parseScene(await f.text());
          if (!scene) { ed.toast('That file is not a Cubidraw drawing'); return; }
          ed.replaceScene(scene);
          if (scene.appState?.camera) ed.renderer?.setCamera(scene.appState.camera);
          ed.toast(`Opened ${f.name}`);
        }}
      />
    </div>
  );
}
