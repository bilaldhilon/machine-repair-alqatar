import Image from "next/image"
import { FloatingCTAs } from "../components/floating-ctas"

export default function HomePage() {
  return (
    <main>
      {/* Header with simple tabs that work on mobile and desktop */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur">
        <nav className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <Image
                src="/images/hero-illustration.png"
                alt="تصليح غسالات - الواجهة"
                width={0}
                height={0}
                className="hidden"
                priority
              />
              <span className="font-bold text-lg">فني تصليح غسالات</span>
            </div>
            <ul className="flex items-center gap-4 overflow-x-auto whitespace-nowrap text-sm md:gap-6">
              <li>
                <a href="#home" className="hover:underline">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#options" className="hover:underline">
                  خيارات التصليح
                </a>
              </li>
              <li>
                <a href="#info" className="hover:underline">
                  معلومات
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:underline">
                  اتصال
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="bg-gradient-to-b from-blue-800 to-blue-600 text-background">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-20 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h1 className="text-2xl md:text-4xl font-bold leading-relaxed text-pretty">
              هل تحتاج إلى خدمة تصليح بأسعار معقولة؟ للغسالات اتوماتيك الخاصة بك؟
            </h1>
            <p className="leading-relaxed">
              نحن أفضل شركة <span className="font-semibold">القطر</span> تصليح غسالات اتوماتيك وعادي ولدينا أفضل الفنيين{" "}
              <span className="font-semibold">هندي باكستانيين</span> المعتمدين في
              <span className="font-semibold"> القطر</span>.
            </p>
            <div className="flex items-center gap-4 whitespace-nowrap overflow-x-auto text-sm md:text-base">
              <span className="inline-flex items-center">
                ✅ أفضل فني غسالات باكستاني <span className="font-semibold">القطر</span>
              </span>
              <span className="inline-flex items-center">✅ نقوم تصليح أي ماركات من غسالات ونشافات</span>
              <span className="inline-flex items-center">
                ✅ خدمة عالية الجودة تصليح بأسعار معقولة <span className="font-semibold">القطر</span>
              </span>
              <span className="inline-flex items-center">✅ استخدام قطع غيار غسالات اتوماتيك الأصلية</span>
              <span className="inline-flex items-center">
                ✅ خدمات منازل جميع مناطق <span className="font-semibold">القطر</span>
              </span>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <Image
              src="/images/hero-illustration.png"
              alt="فني تصليح غسالات في القطر"
              width={380}
              height={380}
              className="h-auto w-[260px] md:w-[380px]"
              priority
            />
          </div>
        </div>
      </section>

      {/* OPTIONS - short, brand names removed */}
      <section id="options" className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-xl md:text-2xl font-bold mb-4">خيارات التصليح</h2>
          <p className="leading-relaxed">
            تصليح غسالات أوتوماتيك ونشافات في <span className="font-semibold">القطر</span> بخبرة فنيين معتمدين وباستخدام
            قطع أصلية مع ضمان. نصل إلى منزلك بسرعة ونقدّم تشخيصاً واضحاً وتكلفة مناسبة.
          </p>
        </div>
      </section>

      {/* INFO - concise paragraph from your screenshot; no city names */}
      <section id="info" className="bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-10 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold">فنيين ذوي خبرة ومعتمدين</h2>
          <p className="leading-relaxed">
            لدينا تصليح غسالات بفنيين هندي باكستانيين في فريقنا. فني الغسالات لدينا مدرّبون لإدارة أي نوع من الأجهزة
            المنزلية ويقنع الفنيون لدينا بمهارات عالية في أساليب الإصلاح وسيقومون بحل جميع مشاكلكم مع أي علامة تجارية من
            الغسالات لديك، مع أسعار مناسبة وجودة ثابتة.
          </p>
        </div>
      </section>

      {/* CONTACT - number and email only; no city names */}
      <section id="contact" className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center space-y-2">
          <h2 className="text-xl md:text-2xl font-bold">اتصال</h2>
          <p>
            واتساب: <strong>71030582</strong>
          </p>
          <p>
            البريد: <strong>Washerrepairservices@gmail.com</strong>
          </p>
        </div>
      </section>

      <FloatingCTAs />
    </main>
  )
}
