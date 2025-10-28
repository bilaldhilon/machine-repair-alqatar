"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CtaButtons } from "./cta-buttons"

const PHONE = "+923098706815"
const WHATSAPP = "923098706815"
const EMAIL = "info@washingmachinerepairqatar.com"

export function ContactForm() {
  const [name, setName] = useState("")
  const [mobile, setMobile] = useState("")
  const [brand, setBrand] = useState("")
  const [message, setMessage] = useState("")

  function validatePhone(p: string) {
    return /^[0-9+\s-]{8,15}$/.test(p)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return alert("الاسم مطلوب")
    if (!validatePhone(mobile)) return alert("رقم الهاتف غير صالح")
    const composed =
      `الاسم: ${name}\n` +
      `الهاتف: ${mobile}\n` +
      (brand ? `العلامة: ${brand}\n` : "") +
      (message ? `المشكلة: ${message}\n` : "") +
      "الموقع: قطر"

    const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(composed)}`
    window.open(wa, "_blank")
  }

  return (
    <div className="rounded-lg border bg-card p-4 md:p-6">
      <h3 className="mb-4 text-lg font-semibold">تواصل معنا الآن</h3>
      <form onSubmit={handleSubmit} className="grid gap-3">
        <div className="grid gap-1">
          <label className="text-sm" htmlFor="name">
            الاسم
          </label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="اكتب اسمك" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm" htmlFor="mobile">
            رقم الهاتف
          </label>
          <Input
            id="mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
            inputMode="tel"
            placeholder="مثال: 00974xxxxxxx"
            pattern="[0-9+\s-]{8,15}"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm" htmlFor="brand">
            ماركة الغسالة (اختياري)
          </label>
          <Input
            id="brand"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Samsung, LG, Whirlpool..."
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm" htmlFor="message">
            وصف المشكلة (اختياري)
          </label>
          <Textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="اكتب وصفاً موجزاً للعطل"
            rows={4}
          />
        </div>
        <div className="flex items-center justify-between gap-3 pt-2">
          <Button type="submit" className="bg-primary text-primary-foreground">
            أرسل عبر واتساب
          </Button>

          <CtaButtons
            phone={PHONE}
            whatsapp={WHATSAPP}
            email={EMAIL}
            message={message || "مرحباً، أريد حجز موعد لتصليح الغسالة في قطر. هذه رسالة من نموذج الموقع."}
          />
        </div>
      </form>
    </div>
  )
}
