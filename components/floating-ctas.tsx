"use client"

type Props = {
  whatsappNumberDisplay?: string // e.g. "71030582"
  whatsappLink?: string // e.g. "https://wa.me/97471030582"
  phoneTel?: string // e.g. "+97471030582"
}

export function FloatingCTAs({
  whatsappNumberDisplay = "71030582",
  whatsappLink = "https://wa.me/97471030582",
  phoneTel = "+97471030582",
}: Props) {
  return (
    <>
      {/* Centered WhatsApp button with number only */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-50 left-1/2 -translate-x-1/2 bottom-4 px-6 py-3 rounded-full bg-primary text-primary-foreground shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/60"
        aria-label="تواصل واتساب"
      >
        {whatsappNumberDisplay}
      </a>

      {/* Left side phone dial button, positioned a bit higher so it sits above the center button */}
      <a
        href={`tel:${phoneTel}`}
        className="fixed z-50 bottom-24 left-4 px-4 py-3 rounded-full bg-foreground text-background shadow-lg focus:outline-none focus:ring-2 focus:ring-foreground/60 md:left-8"
        aria-label="الاتصال عبر الهاتف"
      >
        اتصال
      </a>
    </>
  )
}
