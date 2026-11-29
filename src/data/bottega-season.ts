import translations from './natale-i18n.json';
import {site} from './site';
export const languages=['it','en','de','fr','es','zh','ja'] as const;
export type Language=typeof languages[number];
export const labels=['Italiano','English','Deutsch','Français','Español','简体中文','日本語'];
export const texts=translations;
export const season={enabled:true, endsAt:'2026-12-26T00:00:00+01:00',timeZone:'Europe/Rome', evergreenAfterExpiry:true};
export const introductoryPoster={image:'/images/natale/natale-in-bottega-idee-regalo.webp',altKey:'giftPosterAlt'};
export const promotions={oil:{enabled:true,previous:75,price:65,litres:5,orderLimit:50,poster:'/images/natale/promo-natale-olio-cerrini.webp',runtimeConfig:'/data/promozioni-bottega.json'},truffle:{enabled:true,startsAt:'2026-11-29T00:00:00+01:00',endsAt:season.endsAt,previous:11.70,price:5.90,weightDrained:15,poster:'/images/natale/locandina-originale.webp'}};
// Add or disable products here; all product cards share this configuration.
export const selection=[
 {id:'truffle',enabled:true,title:'truffleName',category:'truffleCategory',text:'portion',image:'/images/calugi/barattolo-originale.webp',link:'/blog/tartufi-calugi-firenze/'},
 {id:'oil',enabled:true,title:'oilName',category:'oilCategory',text:'oilText',image:'',link:''},
 {id:'blu',enabled:true,title:'bluName',category:'cheeseCategory',text:'bluText',image:'/images/blu61/blu61-carpenedo-principale-800.webp',link:'/blog/blu-61-formaggio-carpenedo-firenze/'},
 {id:'cugusi',enabled:true,title:'cugusiName',category:'cheeseCategory',text:'cugusiText',image:'/images/gran-riserva-cugusi.webp',link:'/specialita-scelte/'},
 {id:'meat',enabled:true,title:'meatName',category:'meatCategory',text:'meatText',image:'/images/banco-elena-ottimizzato.webp',link:'/salumi-e-formaggi/'},
 {id:'jam',enabled:true,title:'jamName',category:'jamCategory',text:'jamText',image:'/images/natale/stringhetto-fragola.webp',link:''},
] as const;
export const pagePath=(lang:Language)=>'/natale/'+(lang==='it'?'':lang+'/');
export const promoActive=(now=Date.now())=>promotions.truffle.enabled&&now>=Date.parse(promotions.truffle.startsAt)&&now<Date.parse(promotions.truffle.endsAt);
export const christmasActive=(now=Date.now())=>season.enabled&&now<Date.parse(season.endsAt);
export const whatsapp=(message:string)=>'https://wa.me/'+site.phoneHref.replace(/\D/g,'')+'?text='+encodeURIComponent(message);

// New selections go in selection above, with translated text keys; enabled:false hides a card.
export const giftPath=(lang:Language)=>'/natale/idee-regalo/'+(lang==='it'?'':lang+'/');
export const giftOrder=['oil','truffle','blu','cugusi','meat','jam'];
