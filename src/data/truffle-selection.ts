import copy from './truffle-selection.json';
export const truffleLanguages = ['it','en','de','fr','es','zh','ja'] as const;
export type TruffleLanguage = typeof truffleLanguages[number];
export const truffleCopy = copy;
export const truffleNames = ['Italiano','English','Deutsch','Français','Español','中文','日本語'];
export const truffleTag = (lang:TruffleLanguage) => lang === 'zh' ? 'zh-Hans' : lang;
export const trufflePath = (lang:TruffleLanguage, selection=false) => `${selection?'/per-gli-amanti-del-tartufo/':'/blog/tartufo-firenze/'}${lang==='it'?'':lang+'/'}`;
export const truffleIds = ['salame-borgo-rovagnati','mortadella','petit-gres','specialita-francese','pecorino-seggiano','affettato-calugi'];
export const truffleImages: {src:string;srcset?:string;width:number;height:number;sourceUrl?:string;credit?:string}[] = [
 ...truffleIds.slice(0,5).map(id=>({src:`/images/tartufo-firenze/${id}-800.webp`,srcset:[480,800,1200,1536].map(w=>`/images/tartufo-firenze/${id}-${w}.webp ${w}w`).join(', '),width:1536,height:1024,...(id==='pecorino-seggiano'?{sourceUrl:'https://www.iolatte.it/portfolio-item/pecorino-al-tartufo/',credit:'Caseificio Seggiano · IoLatte'}:{})})),
 {src:'/images/calugi/barattolo-originale.webp',width:262,height:401}
];
export const truffleHero = {src:'/images/tartufo-firenze/salame-borgo-rovagnati-1200.webp',srcset:truffleImages[0].srcset,width:1536,height:1024};
export const truffleMenuIds = ['mortadella-al-tartufo-e-stracciatella','la-tartufina-lilly','mortadella-al-tartufo-semplice'];
