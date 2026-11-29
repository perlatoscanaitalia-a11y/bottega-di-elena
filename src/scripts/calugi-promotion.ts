import {promotionEnds} from '../data/calugi/config';
export const isCalugiPromotionActive=(now:number)=>Number.isFinite(now)&&now<Date.parse(promotionEnds);
const article=document.querySelector<HTMLElement>('[data-calugi-article]');
if(article){
 const template=article.querySelector<HTMLTemplateElement>('[data-calugi-promo-template]')!;
 const slot=article.querySelector<HTMLElement>('[data-calugi-promo-slot]')!;
 const price=article.querySelector<HTMLElement>('[data-calugi-price-faq]')!;
 const schema=document.querySelector<HTMLScriptElement>('#calugi-schema')!;
 const baseline=JSON.parse(schema.textContent||'{}'),normalAnswer=price.textContent||'';
 let active:boolean|undefined;let timer:ReturnType<typeof setTimeout>|undefined;
 const check=()=>{
  const next=isCalugiPromotionActive(Date.now());
  if(next!==active){
   active=next;slot.replaceChildren();const data=structuredClone(baseline);
   if(next){
    slot.append(template.content.cloneNode(true));price.textContent=article.dataset.priceAnswer||normalAnswer;
    const product=data['@graph'].find((n:Record<string,unknown>)=>n['@type']==='Product');
    product.offers={'@type':'Offer',price:'5.90',priceCurrency:'EUR',priceValidUntil:'2026-12-25',url:product['@id'].split('#')[0],seller:{'@id':'https://bottegadielena.it/#attivita'}};
   }else price.textContent=normalAnswer;
   const faq=data['@graph'].find((n:Record<string,unknown>)=>n['@type']==='FAQPage');
   faq.mainEntity.at(-1).acceptedAnswer.text=price.textContent;
   schema.textContent=JSON.stringify(data);
  }
  clearTimeout(timer);if(next)timer=setTimeout(check,Math.min(Math.max(Date.parse(promotionEnds)-Date.now()+5,10),2147480000));
 };
 check();document.addEventListener('visibilitychange',check);window.addEventListener('pageshow',check);
}
