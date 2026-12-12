import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root='/Users/wendylin/Downloads/WE Marketing Design System';
const domain='https://www.weglobalmarketing.com';
const mirror=process.env.WEM_MIRROR_DIR||'/tmp/wem-live-static-20261211';
const patch=process.env.WEM_MIRROR_PATCH||path.join(root,'outputs/patches/2026-12-11-2027-campaign-calendar');
fs.rmSync(mirror,{recursive:true,force:true}); fs.mkdirSync(mirror,{recursive:true});
const seen=new Set(), queue=[];
function targetFor(url){const u=new URL(url);let p=decodeURIComponent(u.pathname);if(p==='/'||p==='')return 'index.html';if(p.endsWith('/'))p=p.slice(0,-1);if(!path.extname(p))p+='.html';return p.replace(/^\//,'')}
function enqueue(u){try{const x=new URL(u,domain);if(x.origin!==domain)return; x.hash=''; if(/\?lang=/.test(x.search))x.search=''; const k=x.href;if(!seen.has(k)){seen.add(k);queue.push(k)}}catch{}}
const sitemap=fs.readFileSync('/tmp/wem_sitemap.xml','utf8');for(const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g))enqueue(m[1].replace(/&amp;/g,'&'));
for(const p of ['/BlogList.compiled.js','/BlogList.jsx','/wem-shared-blogpost-final.css','/sitemap.xml','/llms.txt','/robots.txt','/favicon.ico','/assets/we-logo.png','/blog/wem-series-logo.png'])enqueue(domain+p);
let cursor=0,fail=[];
while(cursor<queue.length){const batch=queue.slice(cursor,cursor+18);cursor+=batch.length;await Promise.all(batch.map(async url=>{try{const r=await fetch(url,{headers:{'user-agent':'WEM scoped live-baseline mirror/1.0'}});if(!r.ok){fail.push([url,r.status]);return}const b=Buffer.from(await r.arrayBuffer()),rel=targetFor(url),dest=path.join(mirror,rel);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,b);const ct=r.headers.get('content-type')||'';if(/text|javascript|json|xml|svg/.test(ct)||/\.(html|js|jsx|css|xml|txt|svg)$/.test(rel)){const s=b.toString('utf8');for(const m of s.matchAll(/(?:src|href)=["']([^"'#]+)|url\(["']?([^)'"?#]+)|["'](\/?(?:assets|blog|vendor|_compiled|services)\/[^"']+\.(?:png|jpe?g|webp|svg|gif|mp4|js|css))["']/gi)){const v=m[1]||m[2]||m[3];if(v&&!/^(data:|mailto:|tel:|javascript:)/.test(v))enqueue(new URL(v,url).href)}if(rel==='BlogList.compiled.js'||rel==='BlogList.jsx'){for(const m of s.matchAll(/hero-[A-Za-z0-9._-]+\.png/g)){const n=m[0];enqueue(domain+'/blog/'+n);enqueue(domain+'/blog/optimized/'+n.replace('.png','.jpg'));enqueue(domain+'/blog/thumbs/'+n.replace('.png','.jpg'))}}}}catch(e){fail.push([url,String(e)])}}));}
function copyTree(src,dst){for(const e of fs.readdirSync(src,{withFileTypes:true})){const a=path.join(src,e.name),b=path.join(dst,e.name);if(e.isDirectory()){fs.mkdirSync(b,{recursive:true});copyTree(a,b)}else{fs.mkdirSync(path.dirname(b),{recursive:true});fs.copyFileSync(a,b)}}}
copyTree(patch,mirror);
const v=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8'));delete v.buildCommand;
if(!v.headers.some(x=>x.source==='/ko/blog/(.*)'))v.headers.push({source:'/ko/blog/(.*)',headers:[{key:'Cache-Control',value:'no-store, max-age=0'}]});
fs.writeFileSync(path.join(mirror,'vercel.json'),JSON.stringify(v,null,2));
const files=[];function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else{const b=fs.readFileSync(p);files.push({file:path.relative(mirror,p),sha:crypto.createHash('sha1').update(b).digest('hex'),size:b.length,path:p})}}}walk(mirror);
fs.writeFileSync(path.join(mirror,'deployment-manifest.json'),JSON.stringify({createdAt:new Date().toISOString(),count:files.length,bytes:files.reduce((n,f)=>n+f.size,0),failed:fail,files:files.map(({file,sha,size})=>({file,sha,size}))},null,2));
console.log(JSON.stringify({mirror,count:files.length,bytes:files.reduce((n,f)=>n+f.size,0),failed:fail.length,queued:seen.size},null,2));
