import { privacyCopy, type PrivacyLanguage } from '../data/privacy';
import { bannerCopy } from '../data/privacy-banner';
(() => {
 const key = 'elena-privacy-v1', version = '2026-11-25';
 const dialog = document.querySelector<HTMLDialogElement>('[data-cookie-preferences]');
 if (!dialog) return;
 let lang = (dialog.lang || 'it') as PrivacyLanguage;
 let choice: {version:string; maps:boolean; at:number; expires:number} | null = null;
 let lastTrigger: HTMLElement | null = null;
 let timer: ReturnType<typeof setTimeout>;
 const q = <T extends HTMLElement>(s:string) => dialog.querySelector<T>(s)!;
 const checkbox = q<HTMLInputElement>('[data-privacy-maps]');
 const read = () => {
  try {
   const c = JSON.parse(localStorage.getItem(key) || 'null');
   return c && c.version===version && typeof c.maps==='boolean' && Number.isFinite(c.at) && Number.isFinite(c.expires) && c.at<=Date.now() && c.expires>Date.now() && c.expires-c.at<=185*86400000 ? c : null;
  } catch { return null; }
 };
 function apply() {
  checkbox.checked = choice?.maps === true;
  document.querySelectorAll<HTMLTemplateElement>('template[data-google-map]').forEach(template => {
   const parent = template.parentElement!;
   const existing = parent.querySelector('iframe[data-consented-map]');
   const placeholder = parent.querySelector<HTMLElement>('[data-map-placeholder]');
   if (choice?.maps && !existing) {
    const iframe = document.createElement('iframe');
    iframe.dataset.consentedMap=''; iframe.title='Google Maps';
    iframe.src=template.dataset.googleMap!; iframe.width='600'; iframe.height='450';
    iframe.loading='lazy'; iframe.referrerPolicy='no-referrer'; iframe.allowFullscreen=true;
    parent.append(iframe);
   } else if (!choice?.maps) existing?.remove();
   if (placeholder) placeholder.hidden=choice?.maps===true;
  });
  clearTimeout(timer);
  if (choice) timer=setTimeout(()=>{
   if (choice && choice.expires<=Date.now()) { choice=null; apply(); }
   else apply();
  },Math.min(choice.expires-Date.now()+10,2147480000));
 }
 function details() {
  q('[data-privacy-details]').hidden=false;
  q('[data-privacy-save]').hidden=false;
  q('[data-privacy-revoke]').hidden=!choice?.maps;
  checkbox.focus();
 }
 function open(trigger:HTMLElement) {
  lastTrigger=trigger;
  if(dialog!.open) dialog!.close();
  dialog!.show(); details();
 }
 function close() {dialog!.close();lastTrigger?.focus();}
 function save(maps:boolean) {
  const now = new Date(), expires = new Date(now); expires.setMonth(expires.getMonth()+6);
  choice={version,maps,at:now.getTime(),expires:expires.getTime()};
  let stored=true;
  try {localStorage.setItem(key,JSON.stringify(choice));} catch {stored=false;}
  apply(); close();
  document.querySelector('[data-privacy-status]')!.textContent=stored?privacyCopy[lang].status:privacyCopy[lang].memory;
 }
 q('[data-privacy-accept]').addEventListener('click',()=>save(true));
 q('[data-privacy-reject]').addEventListener('click',()=>save(false));
 q('[data-privacy-save]').addEventListener('click',()=>save(checkbox.checked));
 q('[data-privacy-revoke]').addEventListener('click',()=>save(false));
 q('[data-privacy-customize]').addEventListener('click',details);
 q('[data-privacy-close]').addEventListener('click',()=>choice?close():save(false));
 dialog.addEventListener('cancel',e=>{e.preventDefault();choice?close():save(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape' && dialog.open){e.preventDefault();choice?close():save(false);}});
 document.querySelectorAll<HTMLElement>('[data-cookie-preferences-open]').forEach(button=>button.addEventListener('click',()=>open(button)));
 window.addEventListener('storage',e=>{if(e.key===key || e.key===null){choice=read();apply();}});
 window.addEventListener('pageshow',()=>{choice=read();apply();});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){choice=read();apply();}});
 const translations: Record<string,keyof typeof privacyCopy.it> = {
  '#privacy-title':'title','[data-privacy-full-intro]':'intro','[data-privacy-notice]':'notice','[data-privacy-accept]':'accept','[data-privacy-reject]':'reject','[data-privacy-customize]':'customize','[data-privacy-save]':'save','[data-privacy-revoke]':'revoke','[data-privacy-policy]':'privacy','[data-cookie-policy]':'cookies'
 };
 dialog.querySelectorAll<HTMLElement>('[data-privacy-language]').forEach(button=>button.addEventListener('click',()=>{
  lang=button.dataset.privacyLanguage as PrivacyLanguage;
  const t=privacyCopy[lang]; dialog.lang=lang;
  q('#privacy-intro').textContent=bannerCopy[lang];
  const picker=q<HTMLDetailsElement>('.privacy-language-picker');
  q('[data-privacy-current-language]').textContent=button.textContent;
  picker.open=false;
  for(const [selector,name] of Object.entries(translations)) q(selector).textContent=t[name] as string;
  q('[data-privacy-close]').setAttribute('aria-label',t.close);
  q('[data-privacy-categories]').replaceChildren();
  const technical=document.createElement('p');const strong=document.createElement('strong');strong.textContent=t.necessary;technical.append(strong,document.createElement('br'),t.necessaryText);
  const label=document.createElement('label');label.className='privacy-option';
  const span=document.createElement('span');span.textContent=t.maps+' — '+t.mapsText;label.append(checkbox,span);
  const memory=document.createElement('p');memory.textContent=t.memory;q('[data-privacy-categories]').append(technical,label,memory);
  const suffix=lang==='it'?'':lang+'/';q<HTMLAnchorElement>('[data-privacy-policy]').href='/privacy-policy/'+suffix;q<HTMLAnchorElement>('[data-cookie-policy]').href='/cookie-policy/'+suffix;
  dialog.querySelectorAll<HTMLElement>('[data-privacy-language]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 }));
 choice=read();apply();
 if (!choice) dialog.show();
})();
