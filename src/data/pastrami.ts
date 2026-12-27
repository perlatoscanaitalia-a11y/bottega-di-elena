import copy from './pastrami-copy.json';
import images from './pastrami-images.json';
export const pastramiLanguages=['it','en','de','fr','es','zh','ja'] as const;
export type PastramiLanguage=typeof pastramiLanguages[number];
export const pastramiCopy=copy;
export const pastramiPath=(lang:PastramiLanguage)=>'/blog/pastrami-firenze/'+(lang==='it'?'':lang+'/');
export const pastramiNames=['Italiano','English','Deutsch','Français','Español','简体中文','日本語'];
export const pastramiTag=(lang:PastramiLanguage)=>lang==='zh'?'zh-Hans':lang;
export const pastramiProductIds=['pastrami-semplice','pastrami-cheddar-melt','pastrami-fresh'] as const;
export const pastramiImages=images;
export const pastramiSources=[
 {name:'The Forward · Andrew Silverstein · 2022 · Pastrami history',url:'https://forward.com/culture/501684/is-pastrami-jewish-texas-barbecue-smoked-meat-new-york/'},
 {name:'Serious Eats · Robert Moss · 2018 · How Pastrami Really Arrived in New York City',url:'https://www.seriouseats.com/how-pastrami-really-arrived-in-new-york-city'},
 {name:'Smithsonian Magazine · 2025 · Jewish food traditions',url:'https://www.smithsonianmag.com/travel/jewish-food-is-making-a-comeback-in-poland-180986919/'},
 {name:'Katz’s Delicatessen · Pastrami process',url:'https://katzsdelicatessen.com/pastrami'},
];
