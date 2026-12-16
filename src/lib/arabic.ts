//
//  arabic.ts
//  
//
//  Created by Luminous on 06/07/1448 AH.
//
export function normalizeArabic(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // التشكيل والتطويل
    .replace(/[أإآٱ]/g, 'ا') // أشكال الألف
    .replace(/ة/g, 'ه') // TODO: ة ← ه
    .replace(/ى/g, 'ي') // TODO: ى ← ي
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)) // TODO: الأرقام العربية ← لاتينية
    .replace(/٫/g, '.')
    .replace(/٬/g, ',')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

