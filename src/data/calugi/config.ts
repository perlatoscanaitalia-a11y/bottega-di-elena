export const languages = ['it','en','de','fr','es','zh','ja'] as const;
export type CalugiLanguage = typeof languages[number];
export const languageNames = ['Italiano','English','Deutsch','Français','Español','中文','日本語'];
export const articlePath = (lang:CalugiLanguage) => `/blog/tartufi-calugi-firenze/${lang==='it'?'':lang+'/'}`;
export const published = '2026-11-28';
// 26 December 00:00 Europe/Rome (CET, UTC+01:00). Exclusive upper bound.
export const promotionEnds = '2026-12-26T00:00:00+01:00';
export const recipeMeta = [
 {id:'tagliolini',prep:10,cook:5},{id:'risotto',prep:10,cook:20},
 {id:'crostini',prep:10,cook:5},{id:'uova',prep:5,cook:8},
 {id:'tartufina',prep:10,cook:3},
];
export const sources = [
 {name:'Stefania Calugi · Azienda / Company',url:'https://www.tartufi.it/chi-siamo/'},
 {name:'Stefania Calugi · Produzione / Production',url:'https://www.tartufi.it/b2b/'},
 {name:'ICE · Stefania Calugi',url:'https://www.ice.it/en/my-home/find-your-italian-partner/company-details/454237/STEFANIA-CALUGI'},
 {name:'Regione Emilia-Romagna · Tuber aestivum',url:'https://agricoltura.regione.emilia-romagna.it/tartufi/conoscere-il-tartufo/tuber-aestivum-vittad-tuber-uncinatum-chatin'},
];
