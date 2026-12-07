import {hydrateRoot,createRoot} from 'react-dom/client';
import {App} from './App';
import './globals.css';
const route=location.pathname.replace(/^\/Lights-Wedding\/?/,'').replace(/\/$/,'')||'home';
const root=document.getElementById('root')!;
if(root.querySelector('main'))hydrateRoot(root,<App route={route}/>);else createRoot(root).render(<App route={route}/>);
