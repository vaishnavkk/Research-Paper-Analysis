import { useEffect, useState } from 'react'
import { SECTIONS } from '../content/sections'

interface SidebarProps {
  activeId: string
  onSelectSection?: (id: string) => void
}

export default function Sidebar({ activeId, onSelectSection }: SidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function handleLinkClick(id: string) {
    onSelectSection?.(id)
    setMenuOpen(false)
  }

  return (
    <>
      {/* Phone and tablet top bar (< 1024px) */}
      <header className="fixed top-0 left-0 right-0 z-50 flex h-[56px] items-center justify-between border-b border-rule bg-paper px-4 lg:hidden">
        <a
          href="#overview"
          onClick={() => handleLinkClick('overview')}
          className="text-[16px] font-semibold text-ink hover:text-green"
        >
          Deepfake Paper Guide
        </a>
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="cursor-pointer rounded border border-rule bg-paper px-3 py-1 text-[14px] font-medium text-ink hover:bg-green-tint"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      {/* Phone and tablet overlay menu panel (< 1024px) */}
      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="fixed top-[56px] left-0 right-0 z-40 max-h-[calc(100dvh-56px)] overflow-y-auto border-b border-rule bg-paper p-4 lg:hidden"
        >
          <nav aria-label="Sections" className="space-y-1">
            {SECTIONS.map((section) => {
              const isActive = activeId === section.id
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handleLinkClick(section.id)}
                  className={`block border-l-2 px-3 py-2 hover:bg-green-tint ${
                    isActive
                      ? 'border-green text-green'
                      : 'border-transparent text-ink'
                  }`}
                >
                  <span
                    className={`block text-[16px] leading-snug ${
                      isActive ? 'text-green' : 'text-ink'
                    }`}
                  >
                    {section.name}
                  </span>
                  <span className="block text-[12px] font-medium tabular-nums text-muted">
                    {section.number}
                  </span>
                </a>
              )
            })}
          </nav>

          <div className="mt-4 border-t border-rule pt-3 text-small">
            <p className="m-0 text-muted">Unofficial explainer</p>
            <a
              href="#citation"
              onClick={() => setMenuOpen(false)}
              className="text-green"
            >
              Citation
            </a>
          </div>
        </div>
      )}

      {/* Desktop fixed sidebar (>= 1024px) */}
      <aside className="hidden lg:fixed lg:top-0 lg:bottom-0 lg:left-0 lg:flex lg:w-[248px] lg:flex-col lg:justify-between lg:overflow-y-auto lg:border-r lg:border-rule lg:bg-paper lg:p-6">
        <div>
          <a
            href="#overview"
            onClick={() => handleLinkClick('overview')}
            className="mb-6 block text-[16px] font-semibold text-ink hover:text-green"
          >
            Deepfake Paper Guide
          </a>

          <nav aria-label="Sections" className="space-y-1">
            {SECTIONS.map((section) => {
              const isActive = activeId === section.id
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handleLinkClick(section.id)}
                  className={`block border-l-2 px-3 py-2 hover:bg-green-tint ${
                    isActive
                      ? 'border-green text-green'
                      : 'border-transparent text-ink'
                  }`}
                >
                  <span
                    className={`block text-[16px] leading-snug ${
                      isActive ? 'text-green' : 'text-ink'
                    }`}
                  >
                    {section.name}
                  </span>
                  <span className="block text-[12px] font-medium tabular-nums text-muted">
                    {section.number}
                  </span>
                </a>
              )
            })}
          </nav>
        </div>

        <div className="mt-6 border-t border-rule pt-4 text-small">
          <p className="m-0 text-muted">Unofficial explainer</p>
          <a href="#citation" className="text-green">
            Citation
          </a>
        </div>
      </aside>
    </>
  )
}
