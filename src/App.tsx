import { useEffect, useRef, useState } from 'react'
import {
  Check, Copy, DownloadSimple, Globe, Palette, PenNib, Trash,
} from '@phosphor-icons/react'
import { useI18n, type Lang } from './i18n.ts'
import {
  APPLICATIONS, CONCEPTS, DONT_LIST, DO_LIST, KEYWORDS, PALETTES,
  TYPOGRAPHY, briefToText, type Brief, type StyleKey,
} from './engine.ts'

const INDUSTRIES = ['tech', 'food', 'retail', 'health', 'education', 'services', 'fashion', 'finance']
const VALUES = ['trust', 'creativity', 'luxury', 'friendly', 'eco', 'innovation', 'tradition', 'playful']
const STYLES: StyleKey[] = ['minimal', 'modern', 'playful', 'luxury', 'vintage', 'bold']
const COLORS = ['warm', 'cool', 'neutral', 'vibrant', 'mono']
const SAVE_KEY = 'briefly-briefs'
const LANG_KEY = 'briefly-lang'

function Tagline({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <p ref={ref} className="heading-3 mx-auto max-w-2xl text-center text-[#181818]">
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block transition-opacity duration-500" style={{ transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)', transitionDelay: `${i * 70}ms`, opacity: visible ? 1 : 0.3 }}>
          {w}&nbsp;
        </span>
      ))}
    </p>
  )
}

export default function App() {
  const { lang, setLang, t } = useI18n(LANG_KEY)
  const [brand, setBrand] = useState('')
  const [industry, setIndustry] = useState('tech')
  const [values, setValues] = useState<string[]>([])
  const [style, setStyle] = useState<StyleKey>('minimal')
  const [colorPref, setColorPref] = useState('cool')
  const [audience, setAudience] = useState('')
  const [tagline, setTagline] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [brief, setBrief] = useState<Brief | null>(null)
  const [saved, setSaved] = useState<Brief[]>(() => {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY) ?? '[]') as Brief[] } catch { return [] }
  })
  const [copied, setCopied] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(saved)) } catch { /* ignore */ }
  }, [saved])

  const toggleValue = (v: string) =>
    setValues((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))

  const handleGenerate = () => {
    if (!brand.trim()) { setError(t('brandNameRequired')); return }
    setError('')
    setLoading(true)
    window.setTimeout(() => {
      setBrief({
        id: `brief-${Date.now()}`, brand: brand.trim(), industry, style,
        colorPref, values, audience: audience.trim(), tagline: tagline.trim(),
        createdAt: Date.now(),
      })
      setLoading(false)
    }, 700)
  }

  const downloadBrief = (b: Brief) => {
    const blob = new Blob([briefToText(b, lang as Lang)], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${b.brand.replace(/\s+/g, '-').toLowerCase()}-logo-brief.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyBrief = async (b: Brief) => {
    try {
      await navigator.clipboard.writeText(briefToText(b, lang as Lang))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard unavailable */ }
  }

  const saveCurrent = () => {
    if (!brief) return
    if (saved.some((s) => s.id === brief.id)) return
    setSaved((prev) => [brief, ...prev])
    setNotice(t('saved'))
    window.setTimeout(() => setNotice(''), 2000)
  }

  const inputCls = 'w-full rounded-xl border border-[#d4d4d4] bg-white px-4 py-3 text-base text-[#181818] outline-none focus:border-[#0F766E]'
  const labelCls = 'mb-2 block text-sm font-semibold text-[#181818]'
  const palette = brief ? (PALETTES[brief.colorPref] ?? PALETTES.neutral) : []

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#181818]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold">
        {t('skipToContent')}
      </a>
      <header className="sticky top-4 z-20 mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-[#e5e5e5] bg-white/90 px-4 py-3 shadow-sm backdrop-blur sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E] text-white">
            <PenNib size={20} weight="fill" />
          </span>
          <span className="text-xl font-semibold">{t('appName')}</span>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label={t('language')}>
          <Globe size={18} className="text-[#666666]" />
          <button type="button" onClick={() => setLang('en')} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-300 ${lang === 'en' ? 'bg-[#0F766E] text-white' : 'bg-[#f5f5f5] text-[#181818]'}`}>{t('english')}</button>
          <button type="button" onClick={() => setLang('ar')} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-300 ${lang === 'ar' ? 'bg-[#0F766E] text-white' : 'bg-[#f5f5f5] text-[#181818]'}`}>{t('arabic')}</button>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-16 text-center sm:py-24">
          <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-[#CCFBF1] px-4 py-2 text-xs font-semibold text-[#0F766E]">
            <Palette size={14} weight="fill" /> {t('demoNote')}
          </p>
          <h1 className="hero-gradient heading-1 mx-auto max-w-2xl">{t('heroTitle')}</h1>
          <p className="body-3 mx-auto mt-4 max-w-2xl text-[#525252]">{t('heroSub')}</p>
        </section>

        <section className="pb-16"><Tagline text={t('tagline')} /></section>

        <section className="grid gap-6 pb-16 lg:grid-cols-5" aria-label={t('yourBrand')}>
          <form className="rounded-2xl border border-[#e5e5e5] bg-white p-6 lg:col-span-2" onSubmit={(e) => { e.preventDefault(); handleGenerate() }}>
            <h2 className="heading-6 mb-6">{t('yourBrand')}</h2>
            <div className="mb-4">
              <label htmlFor="brand" className={labelCls}>{t('brandName')}</label>
              <input id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder={t('brandNamePlaceholder')} className={inputCls} />
              {error && <p className="mt-2 text-sm font-medium text-[#B91C1C]" role="alert">{error}</p>}
            </div>
            <div className="mb-4">
              <label htmlFor="industry" className={labelCls}>{t('industry')}</label>
              <select id="industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className={inputCls}>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{t(`industry${i[0].toUpperCase()}${i.slice(1)}`)}</option>)}
              </select>
            </div>
            <fieldset className="mb-4">
              <legend className={labelCls}>{t('values')}</legend>
              <div className="flex flex-wrap gap-2">
                {VALUES.map((v) => (
                  <button key={v} type="button" aria-pressed={values.includes(v)} onClick={() => toggleValue(v)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${values.includes(v) ? 'border-[#0F766E] bg-[#0F766E] text-white' : 'border-[#d4d4d4] bg-white text-[#181818]'}`}>
                    {t(`value${v[0].toUpperCase()}${v.slice(1)}`)}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mb-4">
              <label htmlFor="style" className={labelCls}>{t('style')}</label>
              <select id="style" value={style} onChange={(e) => setStyle(e.target.value as StyleKey)} className={inputCls}>
                {STYLES.map((s) => <option key={s} value={s}>{t(`style${s[0].toUpperCase()}${s.slice(1)}`)}</option>)}
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="color" className={labelCls}>{t('colorPref')}</label>
              <select id="color" value={colorPref} onChange={(e) => setColorPref(e.target.value)} className={inputCls}>
                {COLORS.map((c) => <option key={c} value={c}>{t(`color${c[0].toUpperCase()}${c.slice(1)}`)}</option>)}
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="audience" className={labelCls}>{t('audience')}</label>
              <input id="audience" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder={t('audiencePlaceholder')} className={inputCls} />
            </div>
            <div className="mb-6">
              <label htmlFor="tagline" className={labelCls}>{t('taglineInput')}</label>
              <input id="tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder={t('taglinePlaceholder')} className={inputCls} />
            </div>
            <button type="submit" disabled={loading} className="button-md w-full rounded-xl bg-[#0F766E] px-3 py-2 text-white transition-colors duration-300 hover:bg-[#0B5E57] disabled:opacity-60">
              {loading ? t('generating') : t('generate')}
            </button>
          </form>

          <div className="lg:col-span-3">
            <h2 className="heading-5 mb-4">{t('briefTitle')}</h2>
            {loading && (
              <div className="space-y-4" aria-live="polite">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton rounded-2xl border border-[#e5e5e5] bg-white p-6">
                    <div className="mb-3 h-6 w-2/3 rounded bg-[#e5e5e5]" />
                    <div className="mb-2 h-4 w-full rounded bg-[#e5e5e5]" />
                    <div className="h-4 w-1/2 rounded bg-[#e5e5e5]" />
                  </div>
                ))}
              </div>
            )}
            {!loading && !brief && (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#d4d4d4] bg-white p-12 text-center">
                <PenNib size={40} className="mb-4 text-[#0F766E]" />
                <p className="body-3 text-[#525252]">{t('briefEmpty')}</p>
              </div>
            )}
            {!loading && brief && (
              <article className="rise-in space-y-6 rounded-2xl border border-[#e5e5e5] bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="heading-5">{brief.brand}</h3>
                    <p className="caption-4 mt-1 text-[#666666]">
                      {t(`industry${brief.industry[0].toUpperCase()}${brief.industry.slice(1)}`)} · {t(`style${brief.style[0].toUpperCase()}${brief.style.slice(1)}`)} · {t(`color${brief.colorPref[0].toUpperCase()}${brief.colorPref.slice(1)}`)}
                    </p>
                    {brief.tagline && <p className="body-3 mt-2 text-[#525252]">{brief.tagline}</p>}
                  </div>
                  <span className="rounded-full bg-[#CCFBF1] px-3 py-1 text-xs font-semibold text-[#0F766E]">
                    {brief.values.map((v) => t(`value${v[0].toUpperCase()}${v.slice(1)}`)).join(' · ') || '—'}
                  </span>
                </div>

                <section>
                  <h4 className="title-3 mb-2">{t('concept')}</h4>
                  <p className="body-3 text-[#525252]">{CONCEPTS[brief.style][lang as Lang]}</p>
                </section>

                <section>
                  <h4 className="title-3 mb-2">{t('palette')}</h4>
                  <div className="grid grid-cols-5 gap-2">
                    {palette.map((c) => (
                      <div key={c.hex} className="overflow-hidden rounded-xl border border-[#e5e5e5]">
                        <div className="h-12 w-full" style={{ backgroundColor: c.hex }} />
                        <p className="px-2 py-2 text-center text-xs font-semibold">{c.name[lang as Lang]}</p>
                        <p className="px-2 pb-2 text-center text-xs text-[#666666]">{c.hex}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="title-3 mb-2">{t('typography')}</h4>
                  <p className="body-3 text-[#525252]">{TYPOGRAPHY[brief.style][lang as Lang]}</p>
                </section>

                <section>
                  <h4 className="title-3 mb-2">{t('keywords')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {KEYWORDS[brief.style][lang as Lang].map((k) => (
                      <span key={k} className="rounded-full bg-[#f5f5f5] px-3 py-1 text-sm font-medium">{k}</span>
                    ))}
                  </div>
                </section>

                <section className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="title-3 mb-2">{t('applications')}</h4>
                    <ul className="space-y-1 text-sm text-[#525252]">
                      {APPLICATIONS[lang as Lang].map((a) => <li key={a} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#0F766E]" />{a}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="title-3 mb-2">{t('doTitle')} / {t('dontTitle')}</h4>
                    <ul className="space-y-1 text-sm text-[#525252]">
                      {DO_LIST[lang as Lang].map((d) => <li key={d} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#0F766E]" />{d}</li>)}
                      {DONT_LIST[lang as Lang].map((d) => <li key={d} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#B91C1C]" />{d}</li>)}
                    </ul>
                  </div>
                </section>

                <div className="flex flex-wrap gap-2 border-t border-[#e5e5e5] pt-4">
                  <button type="button" onClick={() => downloadBrief(brief)} className="flex items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#0B5E57]">
                    <DownloadSimple size={16} /> {t('download')}
                  </button>
                  <button type="button" onClick={() => copyBrief(brief)} className="flex items-center gap-2 rounded-xl bg-[#f5f5f5] px-4 py-2 text-sm font-semibold transition-colors duration-300">
                    <Copy size={16} /> {copied ? t('copied') : t('copy')}
                  </button>
                  <button type="button" onClick={saveCurrent} disabled={saved.some((s) => s.id === brief.id)} className="rounded-xl bg-[#f5f5f5] px-4 py-2 text-sm font-semibold transition-colors duration-300 disabled:opacity-60">
                    {saved.some((s) => s.id === brief.id) ? t('saved') : t('saveBrief')}
                  </button>
                </div>
              </article>
            )}
          </div>
        </section>

        <section className="pb-16" aria-label={t('savedBriefs')}>
          <h2 className="heading-5 mb-4">{t('savedBriefs')} ({saved.length})</h2>
          {saved.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#d4d4d4] bg-white p-8 text-center">
              <p className="body-3 text-[#525252]">{t('savedEmpty')}</p>
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((b) => (
                <li key={b.id} className="rounded-2xl border border-[#e5e5e5] bg-white p-6">
                  <h3 className="title-2 mb-1">{b.brand}</h3>
                  <p className="caption-4 mb-4 text-[#666666]">
                    {t(`industry${b.industry[0].toUpperCase()}${b.industry.slice(1)}`)} · {t(`style${b.style[0].toUpperCase()}${b.style.slice(1)}`)}
                  </p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setBrief(b)} className="rounded-xl bg-[#f5f5f5] px-3 py-2 text-sm font-semibold transition-colors duration-300">{t('load')}</button>
                    <button type="button" onClick={() => downloadBrief(b)} className="flex items-center gap-2 rounded-xl bg-[#f5f5f5] px-3 py-2 text-sm font-semibold transition-colors duration-300">
                      <DownloadSimple size={16} /> {t('download')}
                    </button>
                    <button type="button" aria-label={t('delete')} onClick={() => setSaved((prev) => prev.filter((x) => x.id !== b.id))} className="rounded-xl p-2 text-[#B91C1C] transition-colors duration-300 hover:bg-[#f5f5f5]">
                      <Trash size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="pb-16" aria-label={t('howTitle')}>
          <h2 className="heading-5 mb-6 text-center">{t('howTitle')}</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-2xl border border-[#e5e5e5] bg-white p-6">
                <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F766E] text-sm font-semibold text-white">{n}</span>
                <h3 className="title-2 mb-2">{t(`howStep${n}Title`)}</h3>
                <p className="body-6 text-[#525252]">{t(`howStep${n}Body`)}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5e5e5] bg-white py-8">
        <p className="caption-5 mx-auto max-w-6xl px-4 text-center text-[#666666] sm:px-6">{t('footerNote')}</p>
      </footer>
      {notice && (
        <p className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-[#181818] px-4 py-2 text-sm font-semibold text-white shadow-lg" role="status">{notice}</p>
      )}
    </div>
  )
}
