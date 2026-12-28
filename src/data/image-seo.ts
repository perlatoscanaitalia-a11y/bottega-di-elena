import {imageMetadata} from '../../scripts/image-metadata.mjs';
import pageImages from './page-images.json';
export const menuImage='/images/menu-digitale/la-salamina-toscana.jpg';
export const imageCopy={
 it:{counter:'Banco di salumi e formaggi della Bottega di Elena a Firenze',menu:'Schiacciata La Toscana della Bottega di Elena a Firenze',gift:'Cesto gastronomico della Bottega di Elena a Firenze',sandwich:'Schiacciata',with:'con'},
 en:{counter:'Cured meat and cheese counter at Bottega di Elena in Florence',menu:'La Toscana schiacciata sandwich at Bottega di Elena in Florence',gift:'Gourmet gift basket from Bottega di Elena in Florence',sandwich:'Schiacciata sandwich',with:'with'},
 de:{counter:'Wurst- und Käsetheke der Bottega di Elena in Florenz',menu:'La Toscana-Schiacciata der Bottega di Elena in Florenz',gift:'Feinkost-Geschenkkorb der Bottega di Elena in Florenz',sandwich:'Schiacciata',with:'mit'},
 fr:{counter:'Comptoir de charcuteries et fromages de la Bottega di Elena à Florence',menu:'Schiacciata La Toscana de la Bottega di Elena à Florence',gift:'Panier gourmand de la Bottega di Elena à Florence',sandwich:'Schiacciata',with:'avec'},
 es:{counter:'Mostrador de embutidos y quesos de Bottega di Elena en Florencia',menu:'Schiacciata La Toscana de Bottega di Elena en Florencia',gift:'Cesta gastronómica de Bottega di Elena en Florencia',sandwich:'Schiacciata',with:'con'},
 zh:{counter:'佛罗伦萨 Bottega di Elena 的冷切肉和奶酪柜台',menu:'佛罗伦萨 Bottega di Elena 的 La Toscana 意式夹心扁面包',gift:'佛罗伦萨 Bottega di Elena 的美食礼篮',sandwich:'意式夹心扁面包',with:'配'},
 ja:{counter:'フィレンツェの Bottega di Elena のハムとチーズのショーケース',menu:'フィレンツェの Bottega di Elena の La Toscana スキアッチャータ',gift:'フィレンツェの Bottega di Elena のグルメギフトバスケット',sandwich:'スキアッチャータ',with:'具材：'},
};
export type ImageLanguage=keyof typeof imageCopy;
export const imageLanguage=(lang:string):ImageLanguage=>lang.split('-')[0] in imageCopy?lang.split('-')[0] as ImageLanguage:'it';
export function menuImageAlt(name:string,ingredients:string[],lang:string){const l=imageLanguage(lang),t=imageCopy[l];return `${t.sandwich} «${name}» ${t.with} ${ingredients.slice(0,2).join(', ')}`;}
export function pageImage(path:string,lang:string,image?:string,alt?:string){
 const t=imageCopy[imageLanguage(lang)],selected=(pageImages as Record<string,{src:string;alt:string}>)[path];
 const gift=path.startsWith('/natale/');
 const src=image??(gift?'/images/natale/cesto-gourmet-idee-regalo-1536.webp':selected?.src)??'/images/banco-elena-ottimizzato.webp';
 const description=alt??(gift?t.gift:selected?.alt)??t.counter;
 return {src,alt:description,...imageMetadata(src)};
}
