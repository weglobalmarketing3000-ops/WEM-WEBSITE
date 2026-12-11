import crypto from 'node:crypto';

const slug='tiktok-shop-2027-marketing-calendar-us-brand-plan';
const domains=['https://www.weglobalmarketing.com','https://weglobalmarketing.com'];
const routes=[`/blog/${slug}`,`/blog/${slug}?lang=zh`,`/ko/blog/${slug}`];
const checks=[];
function ok(name,value,detail=''){checks.push({name,ok:Boolean(value),detail});}
async function get(url){const r=await fetch(url,{redirect:'follow',headers:{'user-agent':'WEM independent publication verifier/1.0'}});return {r,text:await r.text()}}
for(const domain of domains){
  for(const route of routes){const {r,text}=await get(domain+route);ok(`${domain}${route} status`,r.status===200,String(r.status));ok(`${domain}${route} no-store`,(r.headers.get('cache-control')||'').includes('no-store'),r.headers.get('cache-control')||'');ok(`${domain}${route} trilingual body`,text.includes('2027 TikTok Shop Marketing Calendar')&&text.includes('2027 TikTok Shop 年度营销日历')&&text.includes('2027 TikTok Shop 마케팅 캘린더'));ok(`${domain}${route} schema`,(text.match(/BlogPosting/g)||[]).length===3&&(text.match(/FAQPage/g)||[]).length===3);ok(`${domain}${route} FAQ`,(text.match(/<details>/g)||[]).length===18);ok(`${domain}${route} source boundary`,text.includes('did not find a complete official public 2027 U.S. calendar'));ok(`${domain}${route} CTA footer`,text.includes('Ready to turn the calendar into an operating plan?')&&text.includes('© 2026 WE Marketing'));}
}
const {text:index}=await get(domains[0]+'/BlogList.compiled.js?v=20261211-verifier');ok('index rank one',index.indexOf(slug)>0&&index.indexOf(slug)<index.indexOf('viral-window-decision-authority'));ok('three localized cards',index.includes('hero-tiktok-shop-2027-marketing-calendar-ko-v1.png')&&index.includes('languages:["en","zh","ko"]'));
const {text:sitemap}=await get(domains[0]+'/sitemap.xml?v=20261211-verifier');for(const r of routes)ok(`sitemap ${r}`,sitemap.includes(r.replace('&','&amp;'))&&sitemap.includes('<lastmod>2026-12-11</lastmod>'));
const {text:llms}=await get(domains[0]+'/llms.txt?v=20261211-verifier');ok('llms trilingual entry',routes.every(r=>llms.includes(r))&&llms.includes('not a complete official 2027 U.S. schedule'));
for(const lang of ['en','zh','ko'])for(const kind of ['optimized','thumbs']){const u=`${domains[0]}/blog/${kind}/hero-tiktok-shop-2027-marketing-calendar-${lang}-v1.jpg`;const r=await fetch(u);const b=Buffer.from(await r.arrayBuffer());ok(`${kind} ${lang}`,r.status===200&&b.length>20000,`${r.status} ${b.length} ${crypto.createHash('sha256').update(b).digest('hex')}`)}
const passed=checks.filter(x=>x.ok).length,failed=checks.filter(x=>!x.ok);console.log(JSON.stringify({passed,total:checks.length,failed,checks},null,2));if(failed.length)process.exit(1);
