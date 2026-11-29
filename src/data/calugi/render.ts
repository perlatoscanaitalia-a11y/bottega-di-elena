import {recipeMeta,type CalugiLanguage} from './config';
const content=import.meta.glob('./*.md',{eager:true,query:'?raw',import:'default'}) as Record<string,string>;
export const escapeHtml=(text:string)=>text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const inline=(text:string)=>escapeHtml(text).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+|tel:[^\s)]+|mailto:[^\s)]+)\)/g,'<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
// Deliberately small renderer for our trusted, versioned editorial Markdown.
export function renderMarkdown(source:string){
 const lines=source.trim().split(/\r?\n/);let html='',paragraph:string[]=[],list=false,table=false,header=true;
 const flush=()=>{if(paragraph.length){html+='<p>'+inline(paragraph.join(' '))+'</p>';paragraph=[];}if(list){html+='</ol>';list=false;}};
 for(const line of lines){
  if(line.startsWith('|')){flush();if(/^\|[\s:|-]+\|$/.test(line))continue;if(!table){html+='<div class="calugi-table"><table>';table=true;header=true;}const cells=line.split('|').slice(1,-1);html+='<tr>'+cells.map(c=>`<${header?'th scope="col"':'td'}>${inline(c.trim())}</${header?'th':'td'}>`).join('')+'</tr>';header=false;continue;}
  if(table){html+='</table></div>';table=false;}
  if(!line.trim()){flush();continue;}
  const heading=line.match(/^(#{2,3}) (.+)$/);if(heading){flush();html+=`<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`;continue;}
  const step=line.match(/^\d+\. (.+)$/);if(step){if(paragraph.length)flush();if(!list){html+='<ol>';list=true;}html+='<li>'+inline(step[1])+'</li>';continue;}
  if(list){html+='</ol>';list=false;}paragraph.push(line);
 }
 flush();if(table)html+='</table></div>';return html;
}
export function getArticle(lang:CalugiLanguage){
 const raw=content[`./${lang}.md`];
 const title=raw.match(/^# (.+)$/m)![1];const rest=raw.replace(/^# .+\r?\n/,'').trim();
 const firstSection=rest.search(/^## /m);const intro=rest.slice(0,firstSection).trim();
 const sections=rest.slice(firstSection).split(/(?=^## )/m).filter(Boolean);
 const faqSection=sections.pop()!;
 const faqs=faqSection.split(/^### /m).slice(1).map(s=>{const [question,...answer]=s.trim().split(/\r?\n/);return {question,answer:answer.join(' ').trim()};});
 const body=sections.join('\n');
 const recipes=recipeMeta.map((meta,i)=>{
  const match=body.match(new RegExp('^### '+(i+1)+'\\. (.+)\\n([\\s\\S]*?)(?=^### |^## |(?![\\s\\S]))','m'));
  if(!match)throw new Error(`Missing recipe ${lang}/${i}`);
  const blocks=match[2].trim().split(/\n\s*\n/);const ingredients=blocks.find(b=>b.includes(';'))!;
  const steps=match[2].split('\n').filter(s=>/^\d+\. /.test(s)).map(s=>s.replace(/^\d+\. /,''));
  return {...meta,title:match[1],ingredients:ingredients.replace(/^[^:：]+[:：]\s*/,'').split(';').map(s=>s.trim().replace(/\.$/,'')),steps};
 });
 return {title,intro,body,faqs,recipes};
}
