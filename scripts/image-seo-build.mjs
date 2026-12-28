import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {parseHTML} from 'linkedom';import {imageMetadata} from './image-metadata.mjs';
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
export default function imageSeo(){return {name:'elena-image-seo',hooks:{'astro:build:done':({dir})=>{
 const dist=fileURLToPath(dir),publicDir=path.resolve('public'),entries=[];
 for(const file of walk(dist).filter(f=>f.endsWith('.html'))){
  let html=fs.readFileSync(file,'utf8');const d=parseHTML(html).document;
  const canonical=d.querySelector('link[rel=canonical]')?.getAttribute('href');if(!canonical)continue;
  const origin=new URL(canonical).origin,og=d.querySelector('meta[property="og:image"]')?.getAttribute('content');
  const dimensions=src=>imageMetadata(src?.startsWith(origin)?new URL(src).pathname:src,publicDir);
  // Change only intrinsic attributes; preserve HTML, text, URLs, CSS and loading policy.
  html=html.replace(/<img\b[^>]*>/gi,tag=>{const img=parseHTML(tag).document.querySelector('img');const size=dimensions(img?.getAttribute('src'));if(!size)return tag;let result=tag;for(const [attr,value] of Object.entries(size)){const re=new RegExp('\\s'+attr+'=(?:"[^"]*"|\'[^\']*\'|[^\\s>]+)','i');result=re.test(result)?result.replace(re,` ${attr}="${value}"`):result.replace(/\s*\/?>$/,` ${attr}="${value}">`);}return result;});
  const roots=[...d.querySelectorAll('script[type="application/ld+json"]')].flatMap(s=>{const v=JSON.parse(s.textContent);return v['@graph']||[v];});
  const pageTypes=['WebPage','CollectionPage','ItemPage'];const pageRoots=roots.filter(n=>pageTypes.some(t=>[].concat(n['@type']).includes(t))&&(n['@id']===canonical||n.url===canonical));
  let page={'@type':'WebPage','@id':canonical,url:canonical};for(const n of pageRoots)page={...page,...n};
  const pageAliases=new Set(pageRoots.map(n=>n['@id']).filter(Boolean));page['@id']=canonical;page.url=canonical;
  page['@type']=[...new Set(['WebPage',...pageRoots.flatMap(n=>[].concat(n['@type']))])];page.primaryImageOfPage={'@id':canonical+'#primary-image'};
  const primary=roots.find(n=>n['@id']===canonical+'#primary-image');if(!primary)throw Error('Missing shared image descriptor: '+canonical);
  const nodes=roots.filter(n=>!pageRoots.includes(n)&&n!==primary);nodes.unshift(page,primary);
  function normalize(value){
   if(Array.isArray(value))return value.map(normalize);if(!value||typeof value!=='object')return value;
   const out={...value};delete out['@context'];if(pageAliases.has(out['@id']))out['@id']=canonical;
   if(out['@type']==='ImageObject'){
    const url=out.contentUrl||out.url;if(url){const size=dimensions(url);if(size)Object.assign(out,size);out.url=url;out.contentUrl=url;}
    if(url===og&&out['@id']!==primary['@id']){Object.assign(primary,Object.fromEntries(Object.entries(out).filter(([k])=>!['@id','width','height','caption'].includes(k))));return {'@id':primary['@id']};}
   }
   if(['Article','BlogPosting','NewsArticle'].includes(out['@type'])){
    out.mainEntityOfPage={'@id':canonical};
    if(typeof out.image==='string'&&out.image===og)out.image={'@id':primary['@id']};
   }
   if(out['@type']==='MenuItem'&&out['@id']){const id=new URL(out['@id']).hash.slice(1),img=d.getElementById(id)?.querySelector('img');if(img)out.image=new URL(img.getAttribute('src'),origin).href;}
   for(const [key,v] of Object.entries(out))if(v&&typeof v==='object')out[key]=normalize(v);
   return out;
  }
  const normalized=nodes.filter(n=>n!==primary).map(normalize);normalized.splice(1,0,normalize(primary));const byId=new Map(),anonymous=[];
  for(const n of normalized){if(n['@id'])byId.set(n['@id'],{...byId.get(n['@id']),...n});else anonymous.push(n);}
  const graph=[...byId.values(),...anonymous];
  function references(value,isRoot=false){if(Array.isArray(value))return value.map(v=>references(v));if(!value||typeof value!=='object')return value;if(!isRoot&&value['@id']&&byId.has(value['@id']))return {'@id':value['@id']};return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,references(v)]));}
  const linkedGraph=graph.map(n=>references(n,true));
  html=html.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,'');
  html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':linkedGraph}).replaceAll('<','\\u003c')}</script></head>`);
  fs.writeFileSync(file,html);
  if(d.querySelectorAll('meta[name=robots]').length&&[...d.querySelectorAll('meta[name=robots]')].some(n=>/noindex/i.test(n.getAttribute('content'))))continue;
  // One stable, largest existing variant per photograph, not every srcset size.
  const photos=new Set([og]);for(const img of d.querySelectorAll('main img,article img')){let src=img.getAttribute('src');const variants=(img.getAttribute('srcset')||'').split(',').map(v=>v.trim().split(/\s+/)[0]).filter(Boolean);if(variants.length)src=variants.at(-1);if(src&&!/logo|favicon|timbri|poster|promo-/i.test(src))photos.add(new URL(src,origin).href);}
  const distinct=new Map();for(const photo of photos){if(!photo)continue;const key=photo.replace(/-(480|800|960|1199|1200|1536|1600)(?=\.[^.]+$)/,'');const previous=distinct.get(key);if(!previous||(dimensions(photo)?.width||0)>(dimensions(previous)?.width||0))distinct.set(key,photo);}
  entries.push({url:canonical,images:[...distinct.values()]});
 }
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+entries.map(e=>`<url><loc>${escape(e.url)}</loc>${e.images.map(u=>`<image:image><image:loc>${escape(u)}</image:loc></image:image>`).join('')}</url>`).join('')+'</urlset>';
 fs.writeFileSync(path.join(dist,'sitemap-images.xml'),xml);
 const index=path.join(dist,'sitemap-index.xml'),source=fs.readFileSync(index,'utf8'),origin=new URL(entries[0].url).origin;
 if(!source.includes('/sitemap-images.xml'))fs.writeFileSync(index,source.replace('</sitemapindex>',`<sitemap><loc>${origin}/sitemap-images.xml</loc></sitemap></sitemapindex>`));
 console.log(`[image-seo] ${entries.length} indexable pages; intrinsic dimensions, graph and image sitemap generated`);
}}};}
