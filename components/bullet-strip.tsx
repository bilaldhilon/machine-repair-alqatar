"use client"

export default function BulletStrip({
  items,
  className = "",
}: {
  items: string[]
  className?: string
}) {
  return (
    <div
      dir="rtl"
      className={`bullet-strip no-scrollbar flex items-center gap-4 overflow-x-auto whitespace-nowrap ${className}`}
      aria-label="نقاط رئيسية عن الخدمة"
    >
      {items.map((text, i) => (
        <span key={i} className="inline-flex items-center gap-2 text-pretty">
          <span aria-hidden="true">✅</span>
          <span>{text}</span>
        </span>
      ))}
    </div>
  )
}
