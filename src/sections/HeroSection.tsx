import { PAPER_CITATION } from '../content/sections'

export default function HeroSection() {
  return (
    <section id="overview">
      <div
        id="hero"
        className="hero-band flex min-h-[420px] w-full flex-col justify-start p-6 lg:min-h-[480px] lg:justify-end lg:p-12"
      >
        <div className="hero-title-wrap">
          <p className="mb-3 text-[14px] leading-snug text-paper">
            Plain-English guide
          </p>
          <h1 id="hero-title" className="m-0 text-paper">
            Dual-Space Hierarchical Learning for Deepfake Detection
          </h1>
        </div>
      </div>

      <div className="px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[160px_1fr] lg:gap-8">
          <div className="text-small">The paper</div>
          <div className="max-w-[68ch] space-y-1">
            <p className="m-0">{PAPER_CITATION.authors}</p>
            <p className="m-0">{PAPER_CITATION.journal}</p>
            <p className="m-0">
              <a href={PAPER_CITATION.doiUrl}>{PAPER_CITATION.doiText}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
