import { createRoot } from 'react-dom/client';
import { Editor } from './editor/editor';
import { startAnalytics, trackUse } from './analytics';
import { createHost } from './host';
import './styles.css';
import { App } from './ui/App';

const ed = new Editor();
const host = createHost(ed);
// anonymous visit and feature counts, on the official public site only
startAnalytics(host.kind);
ed.onUsage = trackUse;
// handy for poking at the scene from the browser console
(window as unknown as { cubidraw: Editor }).cubidraw = ed;

createRoot(document.getElementById('root')!).render(<App ed={ed} host={host} />);
