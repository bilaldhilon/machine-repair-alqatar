"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

const WHATSAPP_NUMBER_E164 = "97471030582"
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER_E164}`
const WHATSAPP_DISPLAY = "71030582"
const EMAIL = "Washerrepairservices@gmail.com"
const PHONE_E164 = "+97471030582"
const PHONE_DISPLAY = "71030582"

function openWhatsApp(text?: string) {
  const url = text ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : WHATSAPP_URL
  window.open(url, "_blank", "noopener,noreferrer")
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <RepairOptions />
      <AboutQatar />
      {/* <Brands /> */}
      <MoreInfo />
      <Gallery />
      <ContactSimple />
      <Footer />
      {/* <WhatsAppFloat /> */}
      <LeftDialerBadge />
      <PhoneFloat />
    </main>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="#hero" className="font-bold text-xl flex items-center gap-2" aria-label="الرئيسية">
          <Image src="/images/logo.png" alt="فني تصليح غسالات - قطر" width={150} height={48} className="h-10 w-auto" />
        </Link>
        <nav className="flex items-center gap-4 md:gap-6 text-sm font-medium overflow-x-auto">
          <a href="#hero" className="hover:opacity-80 transition-opacity">
            الرئيسية
          </a>
          <a href="#options" className="hover:opacity-80 transition-opacity">
            خيارات التصليح
          </a>
          <a href="#about" className="hover:opacity-80 transition-opacity">
            عن الخدمة
          </a>
          {/* <a href="#brands" className="hover:opacity-80 transition-opacity">
            العلامات التجارية
          </a> */}
          <a href="#info" className="hover:opacity-80 transition-opacity">
            المزيد
          </a>
          <a href="#gallery" className="hover:opacity-80 transition-opacity">
            الصور
          </a>
          <a href="#contact" className="hover:opacity-80 transition-opacity">
            اتصل بنا
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-2 md:order-1 text-right">
            <h3 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
              هل تحتاج إلى خدمة تصليح بأسعار معقولة للغسالات الأوتوماتيك الخاصة بك؟
            </h3>
            <p className="mb-4 text-lg md:text-xl">
              نحن أفضل شركة في <span className="font-semibold">القطر</span> لتصليح الغسالات الأوتوماتيك والعادية، ولدينا
              أفضل الفنيين <span className="font-semibold">الهنود والباكستانيين</span> المعتمدين في{" "}
              <span className="font-semibold">القطر</span>.
            </p>

            <ul
              className="flex flex-col gap-2 text-lg md:text-xl md:flex-row md:flex-wrap md:gap-x-6 md:gap-y-2"
              aria-label="مزايا الخدمة"
            >
              <li className="inline-flex items-start gap-2 leading-8">
                <CheckIcon />
                <span>
                  أفضل فني غسالات باكستاني في <span className="font-semibold">القطر</span>
                </span>
              </li>
              <li className="inline-flex items-start gap-2 leading-8">
                <CheckIcon />
                <span>نصلّح جميع الماركات من الغسالات والنشافات</span>
              </li>
              <li className="inline-flex items-start gap-2 leading-8">
                <CheckIcon />
                <span>
                  خدمة عالية الجودة بأسعارٍ معقولة في <span className="font-semibold">القطر</span>
                </span>
              </li>
              <li className="inline-flex items-start gap-2 leading-8">
                <CheckIcon />
                <span>نستخدم قطع غيار أصلية للغسالات الأوتوماتيك</span>
              </li>
              <li className="inline-flex items-start gap-2 leading-8">
                <CheckIcon />
                <span>
                  خدمة منازل في جميع مناطق <span className="font-semibold">القطر</span>
                </span>
              </li>
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <Image
              src="/images/hero-cartoon.png"
              alt="فني تصليح غسالات في القطر"
              width={640}
              height={640}
              className="mx-auto h-auto w-full max-w-[480px] hero-illustration"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function RepairOptions() {
  return (
    <section id="options" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-6">
          خيارات وخدمات تصليح الغسالات في القطر
        </h2>
        <p className="text-lg text-center mb-8">
          نقدم تصليح غسالات أوتوماتيك وعادي ونشافات بخدمة منزلية في جميع مناطق القطر، بواسطة فنيين هندي وباكستاني
          معتمدين وقطع غيار أصلية وتسعير شفاف.
        </p>
        <ul className="grid gap-4 md:grid-cols-2 text-right text-lg">
          <li className="flex items-start gap-3 justify-end">
            <span>أفضل فني غسالات باكستاني القطر</span>
          </li>
          <li className="flex items-start gap-3 justify-end">
            <span>نقوم تصليح أي ماركات من غسالات ونشافات</span>
          </li>
          <li className="flex items-start gap-3 justify-end">
            <span>خدمة عالية الجودة تصليح بأسعار معقولة القطر</span>
          </li>
          <li className="flex items-start gap-3 justify-end">
            <span>استخدام قطع غيار غسالات اتوماتيك الأصلية</span>
          </li>
          <li className="flex items-start gap-3 justify-end">
            <span>خدمات منازل جميع مناطق القطر</span>
          </li>
        </ul>

        {/* Optional long text collapsed to keep the page simple */}
        <details className="mt-10 rounded-lg border bg-card p-4 text-right">
          <summary className="cursor-pointer font-semibold text-primary">نص كامل (عرض المزيد)</summary>
          <div className="mt-4 space-y-4 leading-relaxed">
            <p>
              تصليح غسالات بأسعار معقولة لخدمات — نفخر بتقديم خدمة تصليح الغسالات والمجففات الأوتوماتيكية بالكامل هنا في
              القطر. يقدم المتخصصون المرخصون لدينا خدمة سريعة للحفاظ على تشغيل غسالتك بشكل صحيح.
            </p>
            <p>
              لدينا خبرة واسعة في جميع أنواع الغسالات: الأوتوماتيك بالكامل، النصف أوتوماتيك، والعادية. نحن مؤهلون لإصلاح
              جميع الماركات الشائعة دون استثناء.
            </p>
            <p>
              لماذا نحن؟ فنيون معتمدون، استجابة سريعة، قطع غيار أصلية، تسعير شفاف، وجدولة مرنة حسب الوقت المناسب لك.
            </p>
          </div>
        </details>
      </div>
    </section>
  )
}

function AboutQatar() {
  return (
    <section id="about" className="py-16 md:py-20 bg-secondary">
      <div className="container mx-auto px-4 max-w-5xl text-right space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-4">
          عن خدمة تصليح الغسالات في القطر
        </h2>
        <p className="leading-relaxed text-lg">
          نقدم خدمة تصليح الغسالات الأوتوماتيك والعادية والنشافات بخدمة منزلية سريعة في جميع مناطق{" "}
          <span className="font-semibold">القطر</span>. فريقنا من الفنيين الهنود والباكستانيين المعتمدين يضمن جودة العمل
          وقطع غيار أصلية مع تسعير واضح.
        </p>
        <p className="leading-relaxed">
          نمتلك خبرة واسعة في مختلف أنواع وماركات الغسالات، وهدفنا أن يعود جهازك للعمل بكفاءة وبأسرع وقت.
        </p>
      </div>
    </section>
  )
}

function Brands() {
  return null
}

function MoreInfo() {
  return (
    <section id="info" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 max-w-5xl text-right space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center">المزيد من المعلومات</h2>
        <p className="leading-relaxed text-lg">
          نقدم تصليح الغسالات الأوتوماتيك والعادية والنشافات بخدمة منزلية في جميع مناطق{" "}
          <span className="font-semibold">القطر</span> عبر فنيين معتمدين، مع قطع غيار أصلية وتسعير شفاف واستجابة سريعة.
        </p>

        <details className="mt-4 rounded-lg border bg-card p-4">
          <summary className="cursor-pointer font-semibold text-primary">عرض النص الكامل</summary>
          <div className="mt-4 space-y-4 leading-relaxed">
            <p>
              مرحبًا بكم في خدمة تصليح الغسالات — خدمات منازل لجميع مناطق <span className="font-semibold">القطر</span>.
              يقدّم فريقنا حلولًا سريعة وموثوقة لصيانة الغسالات بمختلف أنواعها.
            </p>
            <p>لماذا نحن؟ فنيون مؤهلون، استجابة سريعة، قطع غيار أصلية، تسعير واضح، ومواعيد مرنة تناسب وقتك.</p>
            <p>
              نعالج الأعطال الشائعة مثل لوحة التحكم، المحرّك، الطبل، التسريب، وأعطال الصرف. تختلف الكلفة حسب نوع العطل
              والقطع المطلوبة.
            </p>
          </div>
        </details>
      </div>
    </section>
  )
}

function Gallery() {
  const images = [
    { src: "/public/images/repair-team.jpg", alt: "فني صيانة الغسالات في القطر" },
    { src: "/public/images/broken-washer.jpg", alt: "تصليح غسالة واتوماتيك" },
    { src: "/images/technician-service.jpg", alt: "خدمة منزلية لتصليح الغسالات" },
    { src: "/images/washing-machine-repair.jpg", alt: "إصلاح أعطال الغسالات" },
    { src: "/images/service-washer.jpg", alt: "خدمة تصليح الغسالات" },
    { src: "/images/dryer-repair.jpg", alt: "تصليح نشافات" },
  ]
  return (
    <section id="gallery" className="py-16 md:py-20 bg-secondary">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-8">صور من أعمالنا</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-lg border bg-card">
              <Image
                src={img.src.replace("/public", "") || "/placeholder.svg"}
                alt={img.alt}
                width={800}
                height={600}
                className="h-56 w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSimple() {
  return (
    <section id="contact" className="py-16 md:py-20 bg-card">
      <div className="container mx-auto px-4 text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">اتصل بنا</h2>
        <p className="text-lg">الهاتف: {PHONE_DISPLAY}</p>
        <p className="text-lg">البريد الإلكتروني: {EMAIL}</p>
        <p className="text-muted-foreground">لأسرع استجابة استخدم زر الاتصال أسفل الشاشة.</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-10 text-center">
        <p className="flex items-center justify-center gap-2">
          <span>خدمة تصليح غسالات في القطر — الهاتف:</span>
          <a
            href={`tel:${PHONE_E164}`}
            className="underline underline-offset-4 font-semibold hover:opacity-80 transition-opacity inline-flex items-center gap-1"
            aria-label="الاتصال عبر الهاتف"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {PHONE_DISPLAY}
          </a>
          <span>— البريد: {EMAIL}</span>
        </p>
      </div>
    </footer>
  )
}

function PhoneFloat() {
  const [raised, setRaised] = useState(false)
  useEffect(() => {
    const onScroll = () => setRaised(window.scrollY > 200)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <a
      href={`tel:${PHONE_E164}`}
      aria-label="الاتصال عبر الهاتف"
      className={cn(
        "fixed left-1/2 -translate-x-1/2 z-50 text-lg btn-gradient rounded-full px-6 h-12 grid place-items-center shadow-lg hover:scale-110 transition-transform whitespace-nowrap",
        raised ? "bottom-24" : "bottom-6",
      )}
    >
      {PHONE_DISPLAY}
    </a>
  )
}

function LeftDialerBadge() {
  const [raised, setRaised] = useState(false)
  useEffect(() => {
    const onScroll = () => setRaised(window.scrollY > 200)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <a
      href={`tel:${PHONE_E164}`}
      aria-label="الاتصال عبر الهاتف"
      className={cn(
        "fixed left-4 z-50 w-14 h-14 btn-dialer rounded-full grid place-items-center shadow-lg hover:scale-110 transition-transform flex items-center justify-center",
        raised ? "bottom-32" : "bottom-6",
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    </a>
  )
}

function CheckIcon() {
  return (
    // small green check icon (no emoji)
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 mt-1"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="#16a34a" />
      <path
        d="M7 12.5l3 3 7-7"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}
