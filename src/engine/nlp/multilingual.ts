import { SupportedLanguage, LanguageConfig } from '../../types';

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  { code: 'en-US', label: 'English', flag: '🇺🇸' },
  { code: 'es-ES', label: 'Español', flag: '🇪🇸' },
  { code: 'hi-IN', label: 'हिन्दी', flag: '🇮🇳' },
];

export function getStopWords(lang: SupportedLanguage): string[] {
  switch (lang) {
    case 'es-ES':
      return ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'mi', 'mis', 'a', 'de', 'para', 'lista', 'por', 'favor', 'y'];
    case 'hi-IN':
      return ['को', 'से', 'के', 'लिए', 'में', 'पर', 'और', 'मेरी', 'सूची', 'कृपया', 'कि', 'का', 'की'];
    case 'en-US':
    default:
      return ['the', 'my', 'some', 'a', 'an', 'to', 'from', 'list', 'please', 'on', 'in', 'for', 'of'];
  }
}

export function getConfirmationMessage(lang: SupportedLanguage, intent: string, itemName: string): string {
  switch (lang) {
    case 'es-ES':
      if (intent === 'ADD') return `He añadido ${itemName} a tu lista.`;
      if (intent === 'REMOVE') return `He quitado ${itemName} de tu lista.`;
      if (intent === 'CLEAR') return 'Lista vaciada.';
      return `Hecho con ${itemName}.`;
    case 'hi-IN':
      if (intent === 'ADD') return `मैंने ${itemName} को आपकी सूची में जोड़ दिया है।`;
      if (intent === 'REMOVE') return `मैंने ${itemName} को आपकी सूची से हटा दिया है।`;
      if (intent === 'CLEAR') return 'सूची खाली कर दी गई है।';
      return `${itemName} हो गया।`;
    case 'en-US':
    default:
      if (intent === 'ADD') return `I've added ${itemName} to your list.`;
      if (intent === 'REMOVE') return `I've removed ${itemName} from your list.`;
      if (intent === 'CLEAR') return 'List cleared.';
      return `Done with ${itemName}.`;
  }
}

export function getConjunctions(lang: SupportedLanguage): string[] {
  switch (lang) {
    case 'es-ES':
      return ['y', 'e', 'además', 'también'];
    case 'hi-IN':
      return ['और', 'तथा', 'एवं'];
    case 'en-US':
    default:
      return ['and', 'also', 'plus', 'as well as'];
  }
}

export function getDefaultLanguage(): SupportedLanguage {
  return 'en-US';
}
