import {build,createServer} from 'vite';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
await build();
const template=await readFile('docs/index.html','utf8');
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false},appType:'custom'});
try{const {routes,render}=await server.ssrLoadModule('/src/render.tsx');for(const route of [...routes,'404']){const {html,title}=render(route);const dir=route&&route!=='404'?'docs/'+route:'docs';await mkdir(dir,{recursive:true});await writeFile(dir+'/'+(route==='404'?'404':'index')+'.html',template.replace('<!--content-->',html).replace(/<title>.*?<\/title>/,'<title>'+title.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</title>'));}await writeFile('docs/.nojekyll','');console.log(`Exported ${routes.length} pages and 404 page`);}finally{await server.close()}
