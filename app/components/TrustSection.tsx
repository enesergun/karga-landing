import Link from "next/link";
import { ANDROID_URL, IOS_URL, ratings, testimonials, type Testimonial } from "../lib/socialProof";

const nf = new Intl.NumberFormat("tr-TR");

function Stars({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <div className="flex gap-0.5 text-warning" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={className} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.36 4.18a1 1 0 0 0 .95.69h4.4c.97 0 1.37 1.24.59 1.81l-3.56 2.59a1 1 0 0 0-.36 1.12l1.36 4.18c.3.92-.75 1.69-1.54 1.12l-3.56-2.59a1 1 0 0 0-1.18 0l-3.56 2.59c-.78.57-1.83-.2-1.54-1.12l1.36-4.18a1 1 0 0 0-.36-1.12L2.15 9.6c-.78-.57-.38-1.81.59-1.81h4.4a1 1 0 0 0 .95-.69l1.36-4.18Z" />
        </svg>
      ))}
    </div>
  );
}

function AppleIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 384 512" fill="currentColor" className={className} aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

function PlayIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" className={className} aria-hidden="true">
      <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
    </svg>
  );
}

function ReviewCard({ t }: { t: Testimonial }) {
  const initial = t.name.charAt(0).toLocaleUpperCase("tr-TR");
  return (
    <figure className="break-inside-avoid mb-5 rounded-3xl border border-border/70 bg-surface p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <Stars />
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-text-muted">
          {t.store === "App Store" ? <AppleIcon className="w-3 h-3" /> : <PlayIcon className="w-3 h-3" />}
          {t.store}
        </span>
      </div>
      {t.title && <p className="font-extrabold text-text-main mb-1.5">{t.title}</p>}
      <blockquote className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">“{t.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-sm font-extrabold text-primary">
          {initial}
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-bold text-text-main">{t.name}</span>
          <span className="text-xs text-text-muted">{t.date}</span>
        </span>
      </figcaption>
    </figure>
  );
}

const trustItems = [
  {
    title: "Üye olmadan başla",
    text: "Hesap açmadan hemen kullan. İstediğin zaman Apple veya Google ile giriş yap, soruların kaybolmadan hesabına taşınsın.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75c-2.68 0-5.22-.58-7.5-1.65Z" />
    ),
    tint: "bg-primary-light text-primary",
  },
  {
    title: "Verilerin sende kalır",
    text: "Soruların satılmaz, reklam için kullanılmaz. Aktarım sırasında şifrelenir ve bulutta güvenle yedeklenir.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.04A11.96 11.96 0 0 1 3.6 6 12 12 0 0 0 3 9.75c0 5.6 3.82 10.3 9 11.62 5.18-1.33 9-6.03 9-11.62 0-1.31-.21-2.57-.6-3.75h-.15c-3.2 0-6.1-1.25-8.25-3.29Z" />
    ),
    tint: "bg-[#ecfdf5] text-success",
  },
  {
    title: "Ücretsiz başla",
    text: "Soru kaydetme, aralıklı tekrar, deneme analizi ücretsiz. Yapay zekâ çözümleri için Karga Kanat'ı 2 hafta ücretsiz dene.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 19.5v-8.25M12 4.88A2.63 2.63 0 1 0 9.38 7.5H12m0-2.62V7.5m0-2.62a2.63 2.63 0 1 1 2.63 2.62H12m-8.63 3.75h17.25c.62 0 1.13-.5 1.13-1.13v-1.5c0-.62-.5-1.12-1.13-1.12H3.38c-.63 0-1.13.5-1.13 1.13v1.5c0 .62.5 1.12 1.13 1.12Z" />
    ),
    tint: "bg-[#fff7ed] text-warning",
  },
  {
    title: "Seni dinleyen bir ekip",
    text: "Her mağaza yorumuna tek tek cevap veriyoruz. Yeni özellikleri senden gelen geri bildirimlerle belirliyoruz.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.63 12a.38.38 0 1 1-.76 0 .38.38 0 0 1 .76 0Zm4 0a.38.38 0 1 1-.76 0 .38.38 0 0 1 .76 0Zm4 0a.38.38 0 1 1-.76 0 .38.38 0 0 1 .76 0ZM2.25 12.76c0 1.6 1.12 2.99 2.7 3.22 1.09.16 2.19.28 3.3.37V21l4.18-4.18a1.14 1.14 0 0 1 .78-.33 48.3 48.3 0 0 0 5.83-.5c1.58-.24 2.7-1.62 2.7-3.23V6.74c0-1.6-1.12-2.99-2.7-3.22A48.4 48.4 0 0 0 12 3c-2.4 0-4.75.17-7.05.52-1.58.23-2.7 1.62-2.7 3.22v6.02Z" />
    ),
    tint: "bg-[#f5f3ff] text-secondary",
  },
];

export default function TrustSection() {
  return (
    <section
      id="yorumlar"
      aria-labelledby="yorumlar-baslik"
      className="w-full bg-background border-t border-border py-16 px-4 sm:px-8 lg:py-24 relative overflow-hidden"
    >
      <div className="absolute top-10 left-[-10%] w-[40%] h-[40%] bg-[#f3e8ff] rounded-full blur-[120px] opacity-50 pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Başlık + puanlar */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1.5 bg-primary-light text-primary rounded-full font-semibold text-xs sm:text-sm mb-4 border border-primary/10">
            30.000+ öğrenci Karga ile çalışıyor
          </span>
          <h2
            id="yorumlar-baslik"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-main tracking-tight mb-4 leading-tight"
          >
            Öğrenciler <span className="text-primary">Karga</span> için ne diyor?
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            YKS, KPSS ve LGS&apos;ye hazırlanan öğrencilerin App Store ve Google Play&apos;deki gerçek yorumları.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
          <a
            href={IOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl bg-surface border border-border/70 p-4 sm:p-5 flex flex-col items-center text-center hover:border-primary/30 transition-colors"
          >
            <span className="text-3xl sm:text-4xl font-extrabold text-text-main">{ratings.appStore.value}</span>
            <Stars className="w-3.5 h-3.5 my-1.5" />
            <span className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-text-secondary">
              <AppleIcon className="w-3.5 h-3.5" /> App Store · {nf.format(ratings.appStore.count)} puan
            </span>
          </a>
          <a
            href={ANDROID_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl bg-surface border border-border/70 p-4 sm:p-5 flex flex-col items-center text-center hover:border-primary/30 transition-colors"
          >
            <span className="text-3xl sm:text-4xl font-extrabold text-text-main">{ratings.googlePlay.value}</span>
            <Stars className="w-3.5 h-3.5 my-1.5" />
            <span className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-text-secondary">
              <PlayIcon className="w-3.5 h-3.5" /> Google Play · {nf.format(ratings.googlePlay.count)} yorum
            </span>
          </a>
          <div className="rounded-3xl bg-surface border border-border/70 p-4 sm:p-5 flex flex-col items-center justify-center text-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary">30.000+</span>
            <span className="mt-2 text-xs sm:text-sm font-semibold text-text-secondary">öğrenci yanlışlarını Karga&apos;da tutuyor</span>
          </div>
          <div className="rounded-3xl bg-surface border border-border/70 p-4 sm:p-5 flex flex-col items-center justify-center text-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-secondary">8 sınav</span>
            <span className="mt-2 text-xs sm:text-sm font-semibold text-text-secondary">YKS, LGS, KPSS, ALES, TUS, DUS, HMGS, YDS</span>
          </div>
        </div>

        {/* Yorumlar */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5">
          {testimonials.map((t) => (
            <ReviewCard key={t.name + t.date} t={t} />
          ))}
        </div>
        <p className="text-center text-xs text-text-muted mt-2">
          Yorumlar{" "}
          <a href={IOS_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
            App Store
          </a>{" "}
          ve{" "}
          <a href={ANDROID_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
            Google Play
          </a>{" "}
          değerlendirmelerinden alınmıştır.
        </p>

        {/* Güven */}
        <h3 className="sr-only">Neden Karga&apos;ya güvenebilirsin?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {trustItems.map((item) => (
            <div key={item.title} className="rounded-3xl bg-surface border border-border/70 p-6">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 ${item.tint}`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  {item.icon}
                </svg>
              </div>
              <h4 className="font-extrabold text-text-main mb-1.5">{item.title}</h4>
              <p className="text-sm text-text-secondary leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-text-muted mt-6">
          Verilerini nasıl işlediğimizi{" "}
          <Link href="/privacy" className="underline hover:text-primary">
            Gizlilik Politikası
          </Link>
          &apos;nda okuyabilirsin.
        </p>
      </div>
    </section>
  );
}
