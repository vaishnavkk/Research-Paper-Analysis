export default function Divider() {
  return (
    <div className="px-6 lg:px-12" aria-hidden="true">
      <div
        className="h-[6px] w-full"
        style={{
          background:
            'linear-gradient(90deg, #1F5C4A 0%, #D9962B 55%, #F7F5EF 100%)',
        }}
      />
    </div>
  )
}
