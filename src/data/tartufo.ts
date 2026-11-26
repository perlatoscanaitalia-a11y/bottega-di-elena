import it from './tartufo-it.json';import en from './tartufo-en.json';import de from './tartufo-de.json';import fr from './tartufo-fr.json';import es from './tartufo-es.json';import zh from './tartufo-zh.json';import ja from './tartufo-ja.json';
import type {TruffleLanguage} from './tartufo-config';
export const truffleCopy: Record<TruffleLanguage, typeof it>={it,en,de,fr,es,zh,ja};
