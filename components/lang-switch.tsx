"use client"

import { useEffect } from "react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const KEY = "cv:lang-switch"
type Spot = { index: number; ratio: number }

/* The page's sections, in the same order in every language */
const sections = () => Array.from(document.querySelectorAll<HTMLElement>("main > section, body .cv-footer"))
const top = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY

/** Where the reader is: which section the top of the screen is in, and how far through it. */
function measure(): Spot {
  const y = window.scrollY
  const all = sections()
  let index = 0
  all.forEach((el, i) => { if (top(el) <= y + 1) index = i })
  const el = all[index]
  const ratio = el ? Math.min(1, Math.max(0, (y - top(el)) / Math.max(1, el.offsetHeight))) : 0
  return { index, ratio }
}

/**
 * Link to the same page in the other language. The switch is a full page load (each language
 * has its own <html lang>), so the reading position is handed over through sessionStorage and
 * restored by section, which holds even though the two languages differ in length.
 */
export function LangSwitch({ href, hrefLang, label, short }: { href: string; hrefLang: string; label: string; short: string }) {
  useEffect(() => {
    let spot: Spot | null = null
    try {
      const raw = sessionStorage.getItem(KEY)
      sessionStorage.removeItem(KEY)
      spot = raw ? JSON.parse(raw) : null
    } catch { return }
    if (!spot || (spot.index === 0 && spot.ratio === 0)) return
    const { index, ratio } = spot
    let cancelled = false
    // After the web font and MotionRoot's pinned sections have set the final page height.
    // A timeout, not requestAnimationFrame: rAF never fires in a tab opened in the background.
    document.fonts.ready.then(() => setTimeout(() => {
      if (cancelled) return
      const el = sections()[index]
      if (!el) return
      window.scrollTo({ top: top(el) + ratio * el.offsetHeight, behavior: "instant" })
      ScrollTrigger.update()
    }, 0))
    return () => { cancelled = true }
  }, [])

  return <a className="cv-lang" href={href} hrefLang={hrefLang} lang={hrefLang} aria-label={label} title={label}
    onClick={() => { try { sessionStorage.setItem(KEY, JSON.stringify(measure())) } catch { /* private mode: plain link */ } }}>
    {short}
  </a>
}
