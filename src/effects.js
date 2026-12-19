import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Текущая страница из адреса: #/projects, #/skills, #/contact, иначе главная */
const pages = ['projects', 'skills', 'resume', 'contact']
const readPage = () => {
  const key = window.location.hash.replace(/^#\/?/, '')
  return pages.includes(key) ? key : 'home'
}

export function usePage() {
  const [page, setPage] = useState(readPage)
  useEffect(() => {
    const onChange = () => setPage(readPage())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  useLayoutEffect(() => {
    const root = document.documentElement
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    root.style.scrollBehavior = ''
  }, [page])
  return page
}

/* Появление блоков при прокрутке */
export function useReveal(page) {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('shown')
            observer.unobserve(e.target)
          }
        }),
      { threshold: 0.15 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [page])
}

/* Полоса прогресса прокрутки */
export function usePageMotion(page) {
  useEffect(() => {
    const root = document.documentElement
    const onScroll = () => {
      const max = root.scrollHeight - root.clientHeight
      root.style.setProperty('--scroll', max > 0 ? (window.scrollY / max).toFixed(4) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [page])
}

/* Печатающийся текст */
export function useTyping(words) {
  const [text, setText] = useState(() => (reducedMotion() ? words[0] : ''))
  useEffect(() => {
    if (reducedMotion()) return undefined
    let word = 0
    let len = 0
    let deleting = false
    let timer
    const tick = () => {
      const full = words[word]
      len += deleting ? -1 : 1
      setText(full.slice(0, len))
      let delay = deleting ? 35 : 75
      if (!deleting && len === full.length) {
        deleting = true
        delay = 1600
      } else if (deleting && len === 0) {
        deleting = false
        word = (word + 1) % words.length
        delay = 350
      }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, 500)
    return () => clearTimeout(timer)
  }, [words])
  return text
}

/* Счётчик, который досчитывает до числа, когда виден */
export function useCountUp(target) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (reducedMotion()) {
        setValue(target)
        return
      }
      const start = performance.now()
      const step = (now) => {
        const t = Math.min((now - start) / 1400, 1)
        setValue(Math.round(target * (1 - (1 - t) ** 3)))
        if (t < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])
  return [ref, value]
}

