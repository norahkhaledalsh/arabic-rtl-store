export type Numerals = 'arab' | 'latn'

export function formatPrice(halalas: number, numerals: Numerals): string {
  const locale = `ar-SA-u-nu-${numerals}`
  // TODO: أنشئي Intl.NumberFormat بالخيارات السابقة وأعيدي النص
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'SAR',
      }).format(halalas / 100)// هذي الداله لعرض الاسعار ( يحول الهلالات لنص سعر)
}

