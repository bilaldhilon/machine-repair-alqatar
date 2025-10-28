"use client"

import { Button } from "@/components/ui/button"
import { Phone, Mail, MessageCircle } from "lucide-react"

type Props = {
  phone: string // "+923098706815"
  whatsapp: string // "923098706815"
  email: string // "info@washingmachinerepairqatar.com"
  message?: string
  className?: string
}

export function CtaButtons({
  phone,
  whatsapp,
  email,
  message = "مرحباً، أريد حجز موعد لتصليح الغسالة في قطر.",
  className,
}: Props) {
  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
  const telHref = `tel:${phone}`
  const mailHref = `mailto:${email}?subject=${encodeURIComponent(
    "استفسار عن تصليح غسالات",
  )}&body=${encodeURIComponent(message)}`

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className || ""}`}>
      <Button asChild className="bg-primary text-primary-foreground">
        <a href={waHref} aria-label="تواصل عبر واتساب">
          <MessageCircle className="ms-1 size-4" />
          <span>واتساب</span>
        </a>
      </Button>
      <Button variant="outline" asChild>
        <a href={telHref} aria-label="اتصال هاتفي">
          <Phone className="ms-1 size-4" />
          <span>اتصال</span>
        </a>
      </Button>
      <Button variant="secondary" asChild>
        <a href={mailHref} aria-label="إرسال بريد إلكتروني">
          <Mail className="ms-1 size-4" />
          <span>بريد إلكتروني</span>
        </a>
      </Button>
    </div>
  )
}
