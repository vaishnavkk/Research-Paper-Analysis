import { Fragment, useEffect, useState } from 'react'
import Divider from './components/Divider'
import Sidebar from './components/Sidebar'
import { PAPER_CITATION, SECTIONS } from './content/sections'
import HeroSection from './sections/HeroSection'
import PlaceholderSection from './sections/PlaceholderSection'

export default function App() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id)

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    )

    if (elements.length === 0) return

    const intersecting = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id)
          } else {
            intersecting.delete(entry.target.id)
          }
        }

        const firstVisible = SECTIONS.find((s) => intersecting.has(s.id))
        if (firstVisible) {
          setActiveId(firstVisible.id)
        }
      },
      {
        rootMargin: '-76px 0px -55% 0px',
        threshold: 0,
      },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  const placeholderSections = SECTIONS.slice(1)

  return (
    <>
      <a
        href="#main-content"
        className="skip-link sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-green focus:bg-paper focus:px-4 focus:py-2 focus:font-medium focus:text-green"
      >
        Skip to content
      </a>

      <Sidebar activeId={activeId} onSelectSection={setActiveId} />

      <main id="main-content" className="pt-[56px] lg:ml-[248px] lg:pt-0">
        <HeroSection />

        {placeholderSections.map((section) => (
          <Fragment key={section.id}>
            <Divider />
            <PlaceholderSection id={section.id} title={section.name} />
          </Fragment>
        ))}

        <footer
          id="citation"
          className="text-small border-t border-rule px-6 py-12 lg:px-12"
        >
          <div className="max-w-[68ch] space-y-2">
            <p className="m-0">
              Unofficial plain-English explainer. Not affiliated with the
              authors or IEEE. Read the original paper for the full details.
            </p>
            <p className="m-0">{PAPER_CITATION.authors}</p>
            <p className="m-0">{PAPER_CITATION.journal}</p>
            <p className="m-0">
              <a href={PAPER_CITATION.doiUrl}>{PAPER_CITATION.doiText}</a>
            </p>
          </div>
        </footer>
      </main>
    </>
  )
}
