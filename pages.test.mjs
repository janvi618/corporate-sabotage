import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const docs=path.join(root,'docs');
const prefix='/example-repository/';
const origin='https://example.github.io';
function walk(folder){return fs.readdirSync(folder,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(folder,e.name)):[path.join(folder,e.name)]);}
function checkReference(file,reference){
 if(!reference||reference.startsWith('#')||/^(?:https?:|data:|blob:|mailto:)/.test(reference))return;
 assert.ok(!reference.startsWith('/'),`${file}: ${reference} must not escape the repository prefix`);
 const relative=path.relative(docs,file).split(path.sep).join('/');
 const resolved=new URL(reference,`${origin}${prefix}${relative}`);
 assert.equal(resolved.origin,origin);
 assert.ok(resolved.pathname.startsWith(prefix),`${file}: ${reference} escapes the Pages site`);
 const local=path.join(docs,decodeURIComponent(resolved.pathname.slice(prefix.length)));
 assert.ok(fs.existsSync(local)&&fs.statSync(local).isFile(),`${file}: missing ${reference}`);
}

test('both entry points and every declared stylesheet, media asset and module resolve under a project prefix',()=>{
 assert.ok(fs.existsSync(path.join(docs,'index.html')));
 assert.ok(fs.existsSync(path.join(docs,'classic.html')));
 assert.ok(fs.existsSync(path.join(docs,'.nojekyll')));
 let checked=0;
 for(const file of walk(docs)){
  const text=/\.(?:html|css|js)$/.test(file)?fs.readFileSync(file,'utf8'):'';
  let references=[];
  if(file.endsWith('.html'))references=[...text.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/g)].map(m=>m[1]);
  if(file.endsWith('.css'))references=[...text.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g)].map(m=>m[1]);
  if(file.endsWith('.js'))references=[
   ...[...text.matchAll(/\bfrom\s+["'](\.[^"']+)["']/g)].map(m=>m[1]),
   ...[...text.matchAll(/\bimport\(\s*["'](\.[^"']+)["']\s*\)/g)].map(m=>m[1])
  ];
  for(const reference of references){checkReference(file,reference);checked++;}
 }
 assert.ok(checked>=25,'the audit must inspect the actual entry points and module graph');
});

test('all dynamically selected character media and ambience are included',()=>{
 const names=['yuki','dee','martin','tomasz','carla','priya'];
 for(const name of names)for(const suffix of ['_portrait.webp','_portrait.mp4','_desk.webp']){
  checkReference(path.join(docs,'index.html'),`assets/${name}${suffix}`);
 }
 for(const asset of ['meeting.webp','meeting.mp4','empty_boardroom.webp','workroom.webp','entrance.webp','ambience.mp3']){
  checkReference(path.join(docs,'classic.html'),`assets/${asset}`);
 }
});

test('third-party notices are present and the published tree contains no host metadata or symbolic links',()=>{
 for(const notice of ['vendor/THREE-LICENSE.txt','assets/font-licenses.txt'])assert.ok(fs.statSync(path.join(docs,notice)).size>100);
 for(const file of walk(docs)){
  assert.equal(fs.lstatSync(file).isSymbolicLink(),false,`${file} must be a portable regular file`);
  const rel=path.relative(docs,file);
  assert.ok(!rel.split(path.sep).some(part=>['.git','.openai','.env'].includes(part)),`host metadata: ${rel}`);
 }
});
