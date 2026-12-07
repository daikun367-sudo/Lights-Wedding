import {renderToString} from 'react-dom/server';
import {App,titles} from './App';
import columns from './columns.json';
export const routes=[...Object.keys(titles).map(k=>k==='home'?'':k),...columns.map(c=>'column/'+c.slug)];
export function render(route:string){const r=route||'home';return {html:renderToString(<App route={r}/>),title:(titles[r]||columns.find(c=>'column/'+c.slug===r)?.title||'ページが見つかりません')+'｜Lights-Wedding'}};
