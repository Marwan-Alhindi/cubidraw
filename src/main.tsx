import { createRoot } from 'react-dom/client';
import { Editor } from './editor/editor';
import { createHost } from './host';
import './styles.css';
import { App } from './ui/App';

const ed = new Editor();
const host = createHost(ed);
// handy for poking at the scene from the browser console
(window as unknown as { cubidraw: Editor }).cubidraw = ed;

createRoot(document.getElementById('root')!).render(<App ed={ed} host={host} />);
