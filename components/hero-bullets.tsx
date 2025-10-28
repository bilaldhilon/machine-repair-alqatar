"use client"

const bullets: string[] = [
  "هل تحتاج إلى خدمة تصليح بأسعارٍ معقولة للغسالات الأوتوماتيك الخاصة بك؟ نحن أفضل شركة في القطر لتصليح الغسالات الأوتوماتيك والعادي، ولدينا أفضل الفنيين الهنود والباكستانيين المعتمدين في القطر.",
  "أفضل فني غسالات باكستاني في القطر",
  "نصلّح جميع الماركات من الغسالات والنشافات",
  "خدمة عالية الجودة بأسعارٍ معقولة في القطر",
  "نستخدم قطع غيار أصلية للغسالات الأوتوماتيك",
  "خدمة منازل في جميع مناطق القطر",
]

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 size-4 shrink-0 rounded-full bg-green-600 text-white p-0.5"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path fill="currentColor" d="M9.55 17.05L4.5 12l1.4-1.4l3.65 3.6l8.1-8.1l1.4 1.4z" />
    </svg>
  )
}

export function HeroBullets() {
  return (
    <div className="rtl-hero">
      {/* Mobile: stacked bullets. Desktop: inline-wrap with comfortable spacing */}
      <ul className="flex flex-col gap-2 text-pretty md:flex-row md:flex-wrap md:items-center md:gap-x-6 md:gap-y-2">
        {bullets.map((txt) => (
          <li key={txt} className="inline-flex items-start gap-2 leading-8">
            <CheckIcon />
            <span>{txt}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default HeroBullets
