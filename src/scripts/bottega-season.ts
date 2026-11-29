import {promoActive,christmasActive} from '../data/bottega-season';
document.querySelectorAll<HTMLElement>('[data-bottega-season]').forEach(root=>{
 const config=JSON.parse(root.dataset.config!);
 let expiryTimer:ReturnType<typeof setTimeout>|undefined;
 const updateOil=async()=>{
  const slot=root.querySelector('[data-oil-promo-slot]'),template=root.querySelector<HTMLTemplateElement>('[data-oil-promo-template]');if(!slot||!template)return;
  let enabled=false;try{const response=await fetch(config.oil.runtimeConfig,{cache:'no-store'});if(response.ok){const flags=await response.json();enabled=config.oil.enabled&&flags.oil?.enabled===true;}}catch{}
  if(enabled&&!slot.firstElementChild)slot.append(template.content.cloneNode(true));else if(!enabled)slot.replaceChildren();
 };
 const update=()=>{
  const active=promoActive(),christmas=christmasActive();
  const title=root.querySelector('[data-season-title]'),intro=root.querySelector('[data-season-intro]');
  if(title)title.textContent=christmas?config.title:config.evergreenTitle;
  if(intro)intro.textContent=christmas?config.intro:config.evergreenIntro;
  const slot=root.querySelector('[data-season-promo-slot]'),template=root.querySelector<HTMLTemplateElement>('[data-season-promo-template]');
  if(slot&&template){if(active&&!slot.firstElementChild)slot.append(template.content.cloneNode(true));else if(!active)slot.replaceChildren();}
  root.querySelectorAll<HTMLAnchorElement>('[data-season-truffle-cta]').forEach(a=>a.href=config.phone+encodeURIComponent(active?config.promoMessage:config.ordinaryMessage));
  document.querySelectorAll<HTMLElement>('[data-season-nav]').forEach(a=>a.textContent=christmas?config.navTitle:config.evergreenTitle);
  clearTimeout(expiryTimer);const remaining=Date.parse(config.promo.endsAt)-Date.now();if(remaining>0)expiryTimer=setTimeout(update,Math.min(remaining+5,2147480000));
 };
 updateOil();window.addEventListener('pageshow',updateOil);document.addEventListener('visibilitychange',updateOil);setInterval(updateOil,30000);
 update();window.addEventListener('pageshow',update);document.addEventListener('visibilitychange',update);setInterval(update,30000);
});
