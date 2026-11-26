// Only this block controls the seasonal offer. The article and recipes are permanent.
export const trufflePromotion = {
 enabled: true,
 price: '5,90',
 currency: 'EUR',
 endsAt: '2026-12-24T23:59:59+01:00',
 whatsappNumber: '393270034324',
};
export const truffleLanguages = ['it','en','de','fr','es','zh','ja'] as const;
export type TruffleLanguage = typeof truffleLanguages[number];
export const truffleLanguageNames = ['Italiano','English','Deutsch','Français','Español','中文','日本語'];
export const trufflePath = (lang: TruffleLanguage) => `/blog/tartufo-nero-estivo-ricette/${lang==='it'?'':lang+'/'}`;
export const truffleRecipeMeta = [
 {id:'spaghetti',prep:5,cook:12}, {id:'uova',prep:5,cook:8}, {id:'risotto',prep:10,cook:20}, {id:'crostini',prep:8,cook:5}, {id:'carpaccio',prep:15,cook:0}
];
