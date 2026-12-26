// Anonymous visit counting for the public site (GoatCounter: no cookies, nothing personal).
// It reports that the page was opened and which features were used, never anything about a drawing.
import { ANALYTICS } from './editor/constants';

interface GoatCounter {
  path?: () => string;
  count?: (v: { path: string; title: string; event: boolean }) => void;
}

const gc = () => (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
const sent = new Set<string>();
const waiting: string[] = [];
let on = false;

export const analyticsOn = () => on;

/**
 * Start counting, but only on the official site in a normal browser tab. Copies that run anywhere else
 * (the editor extension, a fork on another address, a local dev server) never report anything, and neither
 * do visitors whose browser asks not to be tracked.
 */
export function startAnalytics(kind: string) {
  if (kind !== 'web' || location.hostname !== ANALYTICS.host) return;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.doNotTrack === '1' || nav.globalPrivacyControl) return;
  on = true;
  // Report only the page's address. What follows the # can hold a whole shared drawing and is never sent.
  (window as unknown as { goatcounter: GoatCounter }).goatcounter = { path: () => location.pathname };
  const s = document.createElement('script');
  s.async = true;
  s.src = ANALYTICS.script;
  s.dataset.goatcounter = ANALYTICS.endpoint;
  s.onload = () => { for (const name of waiting.splice(0)) send(name); };
  document.head.appendChild(s);
}

function send(name: string) {
  gc()?.count?.({ path: `use-${name}`, title: `Used: ${name}`, event: true });
}

/** Note that a feature was used. Each one is reported at most once per visit. */
export function trackUse(name: string) {
  if (!on || sent.has(name)) return;
  sent.add(name);
  if (gc()?.count) send(name);
  else waiting.push(name);
}
