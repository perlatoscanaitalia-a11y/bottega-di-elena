import integrations from './integrazioni-20261127.json';
import {newIngredients} from './nuove-lingue';
import type { Language } from './lingue';

// Trascrizione dei soli ingredienti dichiarati nel catalogo approvato.
// Nessun ingrediente dedotto dalle fotografie e nessuna attestazione dietetica.
const labels: Record<string, [string,string,string,string]> = {
  bread:['Schiacciata artigianale del Forno Coverciano','Artisan schiacciata from Forno Coverciano','Handwerkliche Schiacciata vom Forno Coverciano','Schiacciata artisanale du Forno Coverciano'],
  plain:['Schiacciata toscana','Tuscan schiacciata','Toskanische Schiacciata','Schiacciata toscane'],
  oil:['Olio d’oliva','Olive oil','Olivenöl','Huile d’olive'], salt:['Sale','Salt','Salz','Sel'],
  sbriciolona:['Sbriciolona artigianale Scarpaccia del Casentino','Artisan Tuscan fennel salami from Scarpaccia in Casentino','Handwerkliche Sbriciolona von Scarpaccia aus dem Casentino','Sbriciolona artisanale de Scarpaccia dans le Casentino'],
  pecorino:['Pecorino Toscano','Tuscan pecorino','Toskanischer Pecorino','Pecorino toscan'],
  onion:['Cipolla caramellata','Caramelised onion','Karamellisierte Zwiebeln','Oignons caramélisés'],
  crudo:['Prosciutto Crudo Toscano Scarpaccia del Casentino','Tuscan cured ham from Scarpaccia in Casentino','Toskanischer Rohschinken von Scarpaccia aus dem Casentino','Jambon cru toscan de Scarpaccia dans le Casentino'],
  agedCrudo:['Prosciutto Crudo Toscano Scarpaccia del Casentino stagionato','Aged Tuscan cured ham from Scarpaccia in Casentino','Gereifter toskanischer Rohschinken von Scarpaccia aus dem Casentino','Jambon cru toscan affiné de Scarpaccia dans le Casentino'],
  tuscanCrudo:['Prosciutto crudo Toscano','Tuscan cured ham','Toskanischer Rohschinken','Jambon cru toscan'],
  rocket:['Rucola fresca','Fresh rocket','Frischer Rucola','Roquette fraîche'],
  salami:['Salame Toscano artigianale Scarpaccia del Casentino','Artisan Tuscan salami from Scarpaccia in Casentino','Handwerkliche toskanische Salami von Scarpaccia aus dem Casentino','Salami toscan artisanal de Scarpaccia dans le Casentino'],
  rusticSalami:['Salame Toscano di Scarpaccia','Tuscan salami from Scarpaccia','Toskanische Salami von Scarpaccia','Salami toscan de Scarpaccia'],
  fig:['Marmellata di fichi','Fig jam','Feigenkonfitüre','Confiture de figues'],
  gorgonzola:['Gorgonzola','Gorgonzola','Gorgonzola','Gorgonzola'], honey:['Miele','Honey','Honig','Miel'],
  stracchino:['Stracchino','Stracchino cheese','Stracchino','Stracchino'],
  stracciatella:['Stracciatella','Stracciatella cheese','Stracciatella','Stracciatella'],
  aubergine:['Melanzane grigliate','Grilled aubergines','Gegrillte Auberginen','Aubergines grillées'],
  mozzarella:['Mozzarella fiordilatte','Fior di latte mozzarella','Fior-di-latte-Mozzarella','Mozzarella fior di latte'],
  driedTomato:['Pomodori secchi','Sun-dried tomatoes','Getrocknete Tomaten','Tomates séchées'],
  tomato:['Pomodoro fresco','Fresh tomato','Frische Tomaten','Tomates fraîches'],
  buffalo:['Mozzarella di bufala di Battipaglia','Buffalo mozzarella from Battipaglia','Büffelmozzarella aus Battipaglia','Mozzarella de bufflonne de Battipaglia'],
  goat:['Formaggio di capra','Goat’s cheese','Ziegenkäse','Fromage de chèvre'],
  cecina:['Cecina toscana di farina di ceci','Tuscan chickpea flatbread','Toskanische Cecina aus Kichererbsenmehl','Cecina toscane à la farine de pois chiches'],
  pesto:['Pesto alla genovese','Genoese basil pesto','Pesto alla genovese','Pesto à la génoise'],
  avocado:['Avocado','Avocado','Avocado','Avocat'],
  premiumBresaola:['Bresaola Punta d’Anca della Valtellina','Valtellina Punta d’Anca bresaola','Bresaola Punta d’Anca aus dem Veltlin','Bresaola Punta d’Anca de la Valteline'],
  bresaola:['Bresaola','Bresaola','Bresaola','Bresaola'],
  burrata:['Burrata','Burrata','Burrata','Burrata'],
  medicei:['Galantina di pollo dei Medicei','Medicei chicken galantine','Hühnergalantine von Medicei','Galantine de poulet des Medicei'],
  galantine:['Galantina di pollo','Chicken galantine','Hühnergalantine','Galantine de poulet'],
  pastrami:['Pastrami di vitello','Veal pastrami','Kalbspastrami','Pastrami de veau'],
  cheddar:['Cheddar','Cheddar','Cheddar','Cheddar'],
  pickles:['Cetriolini','Pickles','Gewürzgurken','Cornichons'],
  mustardSauce:['Salsa alla senape','Mustard sauce','Senfsauce','Sauce à la moutarde'],
  mustard:['Senape','Mustard','Senf','Moutarde'],
  turkey:['Tacchino arrosto','Roast turkey','Gebratener Truthahn','Dinde rôtie'],
  cotto:['Prosciutto cotto Gran Biscotto Rovagnati','Gran Biscotto Rovagnati cooked ham','Kochschinken Gran Biscotto Rovagnati','Jambon cuit Gran Biscotto Rovagnati'],
  fontina:['Fontina','Fontina','Fontina','Fontina'],
  truffleMortadella:['Mortadella al tartufo','Truffle mortadella','Trüffelmortadella','Mortadelle à la truffe'],
  favola:['Mortadella Favola Palmieri Gran Riserva','Favola Palmieri Gran Riserva mortadella','Mortadella Favola Palmieri Gran Riserva','Mortadelle Favola Palmieri Gran Riserva'],
  favolaTruffle:['Mortadella Favola al Tartufo Palmieri','Palmieri Favola truffle mortadella','Mortadella Favola al Tartufo von Palmieri','Mortadelle Favola à la truffe Palmieri'],
  truffle:['Scaglie di tartufo','Truffle shavings','Trüffelspäne','Copeaux de truffe'],
  mushroom:['Crema di funghi tartufata','Truffled mushroom cream','Getrüffelte Pilzcreme','Crème de champignons à la truffe'],
  pistachio:['Granella di pistacchio','Chopped pistachios','Gehackte Pistazien','Éclats de pistache'],
  tuna:['Tonno','Tuna','Thunfisch','Thon'],
  mayo:['Maionese','Mayonnaise','Mayonnaise','Mayonnaise'],
};

export const recipes: Record<string,string[]> = {
  'schiacciata-solo-olio':['plain','oil','salt'],
  'la-sbriciolona':['sbriciolona','pecorino','onion','bread'],
  'la-classica':['agedCrudo','pecorino','rocket','bread'],
  'la-salamina-toscana':['salami','pecorino','fig','bread'],
  'la-premiata':['agedCrudo','gorgonzola','honey','bread'],
  'la-castellana':['crudo','stracchino','rocket','bread'],
  'la-sbriciolona-golosa':['sbriciolona','stracciatella','aubergine','bread'],
  'la-rustica-del-casentino':['rusticSalami','pecorino','onion','bread'],
  'la-mediterranea':['mozzarella','aubergine','driedTomato','rocket','bread'],
  'la-stracciatella':['stracciatella','tomato','rocket','bread'],
  'la-bufalina':['buffalo','tomato','rocket','bread'],
  'la-caprina':['goat','driedTomato','rocket','bread'],
  'la-cecina':['cecina','aubergine','rocket','bread'],
  'la-ligure':['mozzarella','pesto','tomato','rocket','bread'],
  'l-ortolana':['aubergine','driedTomato','tomato','rocket','bread'],
  'l-avocado':['avocado','aubergine','tomato','rocket','bread'],
  'la-bresaola':['premiumBresaola','pecorino','rocket','bread'],
  'la-burrata':['agedCrudo','burrata','tomato','rocket','bread'],
  'la-galantina':['medicei','pecorino','rocket','bread'],
  'la-battipaglia':['crudo','buffalo','tomato','rocket','bread'],
  'pastrami-cheddar-melt':['pastrami','cheddar','pickles','onion','mustardSauce','bread'],
  'pastrami-fresh':['pastrami','tomato','rocket','pickles','mustard','bread'],
  'la-delicata':['turkey','stracciatella','rocket','bread'],
  'cotto-gran-biscotto-fontina':['cotto','fontina','bread'],
  'crudo-mozzarella':['tuscanCrudo','mozzarella','rocket','bread'],
  'gran-biscotto-semplice':['cotto','bread'],
  'crudo-toscano-semplice':['crudo','bread'],
  'sbriciolona-scarpaccia-top-semplice':['sbriciolona','bread'],
  'galantina-semplice':['galantine','bread'],
  'tacchino-arrosto-semplice':['turkey','bread'],
  'bresaola-semplice':['bresaola','bread'],
  'pastrami-semplice':['pastrami','bread'],
  'mortadella-al-tartufo-semplice':['truffleMortadella','bread'],
  'favola-semplice-miglior-mortadella-d-italia':['favola','bread'],
  'la-tartufina-lilly':['truffleMortadella','burrata','truffle','bread'],
  'mortadella-al-tartufo-e-stracciatella':['favolaTruffle','stracciatella','mushroom','bread'],
  'la-favola-miglior-mortadella-d-italia':['favola','stracciatella','pistachio','bread'],
  'la-genovese-miglior-mortadella-d-italia':['favola','stracciatella','pesto','bread'],
  'la-tonnata':['tuna','tomato','rocket','mayo','bread'],
  'tonno-avocado':['tuna','avocado','tomato','rocket','bread'],
};
export function ingredientsFor(id: string, lang: Language) {
  if (id in integrations) {
    const recipe=integrations[id as keyof typeof integrations];
    return recipe.labels[lang].map((label,index)=>({id:recipe.keys[index],label}));
  }
  if (!recipes[id]) throw new Error('Ingredienti mancanti: '+id);
  if(lang==='es'||lang==='zh'||lang==='ja') return recipes[id].map(key=>({id:key,label:newIngredients[key][{es:0,zh:1,ja:2}[lang]]}));
  const index={it:0,en:1,de:2,fr:3}[lang];
  return recipes[id].map(key=>({id:key,label:labels[key][index]}));
}
