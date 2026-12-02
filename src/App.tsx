const SWATCHES = [
  { name: 'green', className: 'bg-green' },
  { name: 'amber', className: 'bg-amber' },
  { name: 'paper', className: 'bg-paper border border-rule' },
  { name: 'ink', className: 'bg-ink' },
  { name: 'amber-deep', className: 'bg-amber-deep' },
] as const

export default function App() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-6">
        Dual-Space Hierarchical Learning for Deepfake Detection
      </h1>
      <p className="mb-10 text-muted">Plain-English guide. Work in progress.</p>

      <div className="flex flex-wrap gap-6" aria-label="Color token swatches">
        {SWATCHES.map((swatch) => (
          <div key={swatch.name} className="flex flex-col items-start gap-2">
            <div
              className={`h-12 w-12 rounded ${swatch.className}`}
              aria-hidden="true"
            />
            <small>{swatch.name}</small>
          </div>
        ))}
      </div>
    </main>
  )
}
