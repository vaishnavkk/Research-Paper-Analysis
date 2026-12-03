interface PlaceholderSectionProps {
  id: string
  title: string
}

export default function PlaceholderSection({
  id,
  title,
}: PlaceholderSectionProps) {
  return (
    <section id={id} className="px-6 py-16 lg:px-12 lg:py-24">
      <div className="max-w-[68ch]">
        <h2 className="mb-4 mt-0">{title}</h2>
        <p className="text-small m-0">Content coming soon.</p>
      </div>
    </section>
  )
}
