export type Palette = { name: { en: string; ar: string }; hex: string }[]

export const PALETTES: Record<string, Palette> = {
  warm: [
    { name: { en: 'Terracotta', ar: 'طيني' }, hex: '#B45309' },
    { name: { en: 'Amber', ar: 'كهرماني' }, hex: '#D97706' },
    { name: { en: 'Cream', ar: 'قشدي' }, hex: '#FEF3C7' },
    { name: { en: 'Espresso', ar: 'إسبريسو' }, hex: '#451A03' },
    { name: { en: 'Clay', ar: 'صلصالي' }, hex: '#C2410C' },
  ],
  cool: [
    { name: { en: 'Deep teal', ar: 'تركوازي عميق' }, hex: '#0F766E' },
    { name: { en: 'Ocean', ar: 'محيطي' }, hex: '#0369A1' },
    { name: { en: 'Mist', ar: 'ضبابي' }, hex: '#E0F2FE' },
    { name: { en: 'Slate', ar: 'رمادي أردوازي' }, hex: '#1E293B' },
    { name: { en: 'Seafoam', ar: 'رغوة البحر' }, hex: '#5EEAD4' },
  ],
  neutral: [
    { name: { en: 'Charcoal', ar: 'فحمي' }, hex: '#181818' },
    { name: { en: 'Stone', ar: 'حجري' }, hex: '#78716C' },
    { name: { en: 'Sand', ar: 'رملي' }, hex: '#E7E5E4' },
    { name: { en: 'White', ar: 'أبيض' }, hex: '#FFFFFF' },
    { name: { en: 'Taupe', ar: 'بني رمادي' }, hex: '#A8A29E' },
  ],
  vibrant: [
    { name: { en: 'Violet', ar: 'بنفسجي' }, hex: '#6D28D9' },
    { name: { en: 'Coral', ar: 'مرجاني' }, hex: '#F43F5E' },
    { name: { en: 'Sunshine', ar: 'شمسي' }, hex: '#FACC15' },
    { name: { en: 'Ink', ar: 'حبْري' }, hex: '#1E1B4B' },
    { name: { en: 'Mint', ar: 'نعناعي' }, hex: '#34D399' },
  ],
  mono: [
    { name: { en: 'Black', ar: 'أسود' }, hex: '#000000' },
    { name: { en: 'Graphite', ar: 'غرافيتي' }, hex: '#272727' },
    { name: { en: 'Grey', ar: 'رمادي' }, hex: '#737373' },
    { name: { en: 'Silver', ar: 'فضي' }, hex: '#D4D4D4' },
    { name: { en: 'White', ar: 'أبيض' }, hex: '#FFFFFF' },
  ],
}

export type StyleKey = 'minimal' | 'modern' | 'playful' | 'luxury' | 'vintage' | 'bold'

export const CONCEPTS: Record<StyleKey, { en: string; ar: string }> = {
  minimal: {
    en: 'A clean wordmark with generous spacing and one small geometric mark. The mark should work alone as an app icon and stay readable at 16 pixels.',
    ar: 'علامة نصية نظيفة بمسافات واسعة وعلامة هندسية صغيرة واحدة. يجب أن تعمل العلامة وحدها كأيقونة تطبيق وتبقى مقروءة عند 16 بكسل.',
  },
  modern: {
    en: 'A geometric mark built from simple shapes with a confident wordmark. The design should feel current, work in one colour, and scale from a business card to a shop sign.',
    ar: 'علامة هندسية مبنية من أشكال بسيطة مع علامة نصية واثقة. يجب أن يبدو التصميم معاصرا ويعمل بلون واحد ويتكيف من بطاقة عمل إلى لافتة محل.',
  },
  playful: {
    en: 'A friendly rounded mark with a small character or shape detail. Curves and warm colours carry the personality, and the mark should make people smile at first sight.',
    ar: 'علامة ودودة مستديرة مع شخصية أو تفصيل شكلي صغير. المنحنيات والألوان الدافئة تحمل الشخصية، ويجب أن تجعل العلامة الناس يبتسمون من النظرة الأولى.',
  },
  luxury: {
    en: 'An elegant monogram with fine lines and restrained spacing. The mark should feel quiet and confident, with generous empty space and a premium finish on print.',
    ar: 'مونوغرام أنيق بخطوط رفيعة ومسافات مضبوطة. يجب أن تبدو العلامة هادئة وواثقة مع مساحة فارغة سخية ولمسة فاخرة في الطباعة.',
  },
  vintage: {
    en: 'A classic badge or emblem with a serif wordmark and heritage details. The design should feel established and trustworthy, like a brand with a long story.',
    ar: 'شارة أو شعار كلاسيكي بعلامة نصية بخط ذي زوائد وتفاصيل تراثية. يجب أن يبدو التصميم راسخا وموثوقا كعلامة لها قصة طويلة.',
  },
  bold: {
    en: 'A strong heavy wordmark with a high contrast mark. Thick shapes and a limited palette make the logo visible from across the street.',
    ar: 'علامة نصية قوية ثقيلة مع رمز عالي التباين. الأشكال السميكة ولوحة محدودة تجعل الشعار مرئيا من بعيد.',
  },
}

export const TYPOGRAPHY: Record<StyleKey, { en: string; ar: string }> = {
  minimal: { en: 'Manrope or Geist, medium weight, wide letter spacing for the wordmark.', ar: 'Manrope أو Geist بوزن متوسط وتباعد حروف واسع للعلامة النصية.' },
  modern: { en: 'Poppins semibold for the wordmark, Manrope regular for supporting text.', ar: 'Poppins شبه عريض للعلامة النصية وManrope عادي للنص الداعم.' },
  playful: { en: 'Poppins bold with rounded terminals, Manrope for body text.', ar: 'Poppins عريض بنهايات مستديرة وManrope لنص المتن.' },
  luxury: { en: 'An elegant serif for the wordmark, letterspaced capitals, Manrope light for text.', ar: 'خط ذو زوائد أنيق للعلامة النصية بأحرف كبيرة متباعدة وManrope خفيف للنص.' },
  vintage: { en: 'A classic serif wordmark with small caps, Manrope for modern contrast in text.', ar: 'علامة نصية بخط ذي زوائد كلاسيكي بأحرف صغيرة كبيرة وManrope للتباين الحديث في النص.' },
  bold: { en: 'Poppins bold, tight spacing, all caps for the wordmark.', ar: 'Poppins عريض بتباعد ضيق وأحرف كبيرة للعلامة النصية.' },
}

export const KEYWORDS: Record<string, { en: string[]; ar: string[] }> = {
  minimal: { en: ['clean', 'calm', 'precise', 'open space'], ar: ['نظيف', 'هادئ', 'دقيق', 'مساحة مفتوحة'] },
  modern: { en: ['geometric', 'confident', 'current', 'sharp'], ar: ['هندسي', 'واثق', 'معاصر', 'حاد'] },
  playful: { en: ['friendly', 'rounded', 'warm', 'cheerful'], ar: ['ودود', 'مستدير', 'دافئ', 'مبهج'] },
  luxury: { en: ['elegant', 'quiet', 'refined', 'premium'], ar: ['أنيق', 'هادئ', 'راق', 'فاخر'] },
  vintage: { en: ['heritage', 'classic', 'trustworthy', 'crafted'], ar: ['تراثي', 'كلاسيكي', 'موثوق', 'مصنوع بعناية'] },
  bold: { en: ['strong', 'loud', 'direct', 'visible'], ar: ['قوي', 'صاخب', 'مباشر', 'مرئي'] },
}

export const DO_LIST = {
  en: ['Keep the mark readable at small sizes', 'Test the logo in one colour first', 'Leave clear space around the logo'],
  ar: ['حافظ على وضوح العلامة بأحجام صغيرة', 'جرّب الشعار بلون واحد أولا', 'اترك مساحة واضحة حول الشعار'],
}
export const DONT_LIST = {
  en: ['Do not stretch or recolour the mark', 'Do not add shadows or gradients to the logo', 'Do not place the logo on busy photos'],
  ar: ['لا تمدد العلامة ولا تغير لونها', 'لا تضف ظلالا أو تدرجات للشعار', 'لا تضع الشعار على صور مزدحمة'],
}
export const APPLICATIONS = {
  en: ['Shop sign and storefront', 'Social media profile', 'Packaging and labels', 'Business cards', 'Website header'],
  ar: ['لافتة المحل وواجهته', 'الملف على وسائل التواصل', 'التغليف والملصقات', 'بطاقات العمل', 'ترويسة الموقع'],
}

export type Brief = {
  id: string
  brand: string
  industry: string
  style: StyleKey
  colorPref: string
  values: string[]
  audience: string
  tagline: string
  createdAt: number
}

export function briefToText(b: Brief, lang: 'en' | 'ar'): string {
  const palette = PALETTES[b.colorPref] ?? PALETTES.neutral
  const lines = [
    `${b.brand} — Logo brief`,
    '',
    `Industry: ${b.industry}`,
    `Style: ${b.style}`,
    `Colour direction: ${b.colorPref}`,
    `Values: ${b.values.join(', ') || '—'}`,
    `Audience: ${b.audience || '—'}`,
    `Tagline: ${b.tagline || '—'}`,
    '',
    `Concept: ${CONCEPTS[b.style][lang]}`,
    '',
    `Typography: ${TYPOGRAPHY[b.style][lang]}`,
    '',
    'Palette:',
    ...palette.map((c) => `  ${c.name[lang]} ${c.hex}`),
    '',
    `Keywords: ${KEYWORDS[b.style][lang].join(', ')}`,
    '',
    'Do:',
    ...DO_LIST[lang].map((d) => `  ${d}`),
    'Do not:',
    ...DONT_LIST[lang].map((d) => `  ${d}`),
  ]
  return lines.join('\n')
}
