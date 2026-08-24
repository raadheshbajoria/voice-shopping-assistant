import { SupportedLanguage } from '../../types';

export interface IntentPattern {
  intent: string;
  patterns: RegExp[];
}

export interface QuantityPattern {
  pattern: RegExp;
  quantityGroup: number;
  unitGroup?: number;
}

export const UNITS: Record<string, string> = {
  'bottles': 'bottle',
  'cans': 'can',
  'bags': 'bag',
  'boxes': 'box',
  'packs': 'pack',
  'pounds': 'lb',
  'pound': 'lb',
  'lbs': 'lb',
  'gallons': 'gallon',
  'liters': 'liter',
  'dozens': 'dozen',
  'cartons': 'carton',
  'bunches': 'bunch',
  'bunch': 'bunch',
  'loaves': 'loaf',
  'pieces': 'piece',
  'rolls': 'roll',
  'pcs': 'pc',
  'kgs': 'kg',
  'kilograms': 'kg',
  'grams': 'g'
};

export const PRICE_PATTERN = /(?:under|less than|below)\s+\$?(\d+(?:\.\d+)?)/i;

export const BRAND_KEYWORDS = [
  'brand',
  'by',
  'from',
  'made by'
];

export function getIntentPatterns(lang: SupportedLanguage): IntentPattern[] {
  switch (lang) {
    case 'es-ES':
      return [
        { intent: 'ADD', patterns: [/^agregar\s+/i, /^añadir\s+/i, /^poner\s+/i, /^necesito\s+/i, /^quiero\s+(comprar\s+)?/i, /^comprar\s+/i] },
        { intent: 'REMOVE', patterns: [/^quitar\s+/i, /^eliminar\s+/i, /^borrar\s+/i, /^sacar\s+/i] },
        { intent: 'SEARCH', patterns: [/^buscar\s+/i, /^encontrar\s+/i, /^mostrar\s+/i] },
        { intent: 'CLEAR', patterns: [/^limpiar\s+(la\s+)?lista/i, /^vaciar\s+/i] },
        { intent: 'CHECK', patterns: [/^marcar\s+/i, /^listo\s+(con\s+)?/i] },
        { intent: 'MODIFY', patterns: [/^cambiar\s+/i, /^modificar\s+/i, /^actualizar\s+/i] } // Basic es-ES modify fallback
      ];
    case 'hi-IN':
      return [
        { intent: 'ADD', patterns: [/^जोड़ो\s*/i, /जोड़ो\s*$/i, /^जोड़\s*/i, /जोड़\s*$/i, /^डालो\s*/i, /डालो\s*$/i, /^मुझे\s+.*\s+चाहिए/i, /^लाओ\s*/i, /लाओ\s*$/i, /^खरीदो\s*/i, /खरीदो\s*$/i, /^लेना\s*/i, /लेना\s*$/i] },
        { intent: 'REMOVE', patterns: [/^हटाओ\s*/i, /हटाओ\s*$/i, /^निकालो\s*/i, /निकालो\s*$/i, /^मिटाओ\s*/i, /मिटाओ\s*$/i] },
        { intent: 'SEARCH', patterns: [/^ढूंढो\s*/i, /ढूंढो\s*$/i, /^खोजो\s*/i, /खोजो\s*$/i, /^दिखाओ\s*/i, /दिखाओ\s*$/i] },
        { intent: 'CLEAR', patterns: [/^सूची\s+साफ\s+करो/i, /सूची\s+साफ\s+करो$/i, /^सब\s+हटाओ/i, /सब\s+हटाओ$/i] },
        { intent: 'CHECK', patterns: [/^हो\s+गया\s*/i, /हो\s+गया\s*$/i] },
        { intent: 'MODIFY', patterns: [/^बदलो\s*/i, /बदलो\s*$/i] } 
      ];
    case 'en-US':
    default:
      return [
        { intent: 'ADD', patterns: [/^add\s+/i, /^put\s+/i, /^get\s+(me\s+)?/i, /^i\s+need\s+/i, /^i\s+want\s+(to\s+buy\s+)?/i, /^buy\s+(me\s+)?/i, /^we\s+need\s+/i, /^grab\s+(me\s+)?/i, /^pick\s+up\s+/i, /^don'?t\s+forget\s+/i] },
        { intent: 'REMOVE', patterns: [/^remove\s+/i, /^delete\s+/i, /^take\s+off\s+/i, /^take\s+out\s+/i, /^drop\s+/i, /^scratch\s+/i, /^cancel\s+/i, /^get\s+rid\s+of\s+/i] },
        { intent: 'MODIFY', patterns: [/^change\s+/i, /^update\s+/i, /^make\s+it\s+/i, /^set\s+/i, /^modify\s+/i] },
        { intent: 'SEARCH', patterns: [/^find\s+(me\s+)?/i, /^search\s+(for\s+)?/i, /^look\s+(for|up)\s+/i, /^show\s+(me\s+)?/i, /^where\s+(is|are|can\s+i\s+find)\s+/i] },
        { intent: 'CLEAR', patterns: [/^clear\s+(the\s+)?(list|all|everything)/i, /^empty\s+(the\s+)?list/i, /^start\s+over/i, /^reset/i] },
        { intent: 'CHECK', patterns: [/^check\s+(off\s+)?/i, /^mark\s+/i, /^done\s+with\s+/i, /^got\s+(the\s+)?/i, /^crossed?\s+off\s+/i] }
      ];
  }
}

export function getQuantityPatterns(lang: SupportedLanguage): QuantityPattern[] {
  switch (lang) {
    case 'es-ES':
      return [
        {
          pattern: /^(\d+)\s+(botellas?|latas?|bolsas?|cajas?|paquetes?|libras?|galones?|litros?|docenas?|cartones?|manojos?|piezas?|rollos?|kilos?|gramos?)\s+(?:de\s+)?/i,
          quantityGroup: 1,
          unitGroup: 2
        },
        {
          pattern: /^(\d+)\s+/i,
          quantityGroup: 1
        }
      ];
    case 'hi-IN':
      return [
        {
          pattern: /^(\d+)\s+(बोतल|डब्बे|पैकेट|किलो|ग्राम|लीटर|दर्जन)\s+(?:का|की|के\s+)?/i,
          quantityGroup: 1,
          unitGroup: 2
        },
        {
          pattern: /^(\d+)\s+/i,
          quantityGroup: 1
        }
      ];
    case 'en-US':
    default:
      return [
        {
          pattern: /^(\d+)\s+(bottles?|cans?|bags?|boxes?|packs?|pounds?|lbs?|gallons?|liters?|dozens?|cartons?|bunche?s?|loave?s|pieces?|rolls?)\s+(?:of\s+)?/i,
          quantityGroup: 1,
          unitGroup: 2
        },
        {
          pattern: /^(\d+)\s+/i,
          quantityGroup: 1
        }
      ];
  }
}
