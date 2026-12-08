import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

const revealTargets = [
  ".eyebrow",
  "h2",
  ".lede",
  ".statement p",
  ".topic-points li",
  ".pipes",
  ".watch",
  ".cards > *",
  ".steps > *",
  ".rows > *",
  ".faq-item",
  ".logo-row li",
  ".cta > *",
  ".close-band p",
  ".close-band .pill",
  ".legal-body section",
].join(", ")

export function Motion() {
  const { pathname } = useLocation()
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [pathname])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const main = document.querySelector("main")
    if (!main) return
    const nodes = [...main.querySelectorAll<HTMLElement>(revealTargets)].filter(
      (node) => !node.closest(".reel, .page-hero, .note-panel, .layer") && !node.classList.contains("in"),
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const node = entry.target as HTMLElement
          node.classList.add("in")
          observer.unobserve(node)
          window.setTimeout(() => {
            node.style.transitionDelay = ""
          }, 1300)
        })
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    )
    nodes.forEach((node) => {
      const index = node.parentElement ? [...node.parentElement.children].indexOf(node) : 0
      node.style.transitionDelay = `${Math.min(index, 5) * 70}ms`
      node.classList.add("reveal")
      observer.observe(node)
    })
    return () => observer.disconnect()
  }, [pathname])

  return <div className="progress" ref={bar} aria-hidden="true" />
}
