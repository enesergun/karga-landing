import Image from "next/image";

// Hero'daki üç telefon. Görseller çerçevesiz ham ekran görüntüleridir (iPhone, 1206x2622
// oranı); telefon çerçevesi CSS ile çizilir. Uygulama güncellendiğinde yalnızca
// public/screens/ altına yeni tarihli dosyaları koyup aşağıdaki yolları güncellemek yeterli
// (dosya adı değişince CDN ve next/image önbelleği de yenilenir).
type Screen = {
  src: string;
  alt: string;
};

type Props = {
  home?: Partial<Screen>;
  reminder?: Partial<Screen>;
  kanat?: Partial<Screen>;
};

const defaults = {
  home: {
    src: "/screens/home-2026-11.webp",
    alt: "Karga yanlış defteri uygulaması ana sayfası - unutulmak üzere olan sorular, günlük soru hedefi ve deneme analizi",
  },
  reminder: {
    src: "/screens/reminder-2026-11.webp",
    alt: "Karga akıllı hatırlatıcı ekranı - yanlış soruları 1, 3, 7, 15 ve 30 gün sonra aralıklı tekrar et",
  },
  kanat: {
    src: "/screens/kanat-2026-11.webp",
    alt: "Karga Kanat yapay zekâ soru çözümü ekranı - çözemediğin soruyu adım adım çözüm ile öğren",
  },
} satisfies Record<string, Screen>;

function Phone({ src, alt, priority, sizes }: Screen & { priority?: boolean; sizes: string }) {
  return (
    <div className="relative h-full w-full rounded-[17%/7.8%] bg-slate-900 p-[3.2%] shadow-[0_30px_60px_-15px_rgba(15,23,42,0.45)] ring-1 ring-slate-700/60">
      <div className="relative h-full w-full overflow-hidden rounded-[14%/6.5%] bg-background">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

function Chip({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div
      className={`hidden lg:flex absolute z-50 items-center gap-2 rounded-2xl border border-border/80 bg-surface/90 px-3.5 py-2 text-xs font-bold text-text-main shadow-lg backdrop-blur-md whitespace-nowrap ${className}`}
    >
      {children}
    </div>
  );
}

export default function HeroPhones({ home, reminder, kanat }: Props) {
  const h = { ...defaults.home, ...home };
  const r = { ...defaults.reminder, ...reminder };
  const k = { ...defaults.kanat, ...kanat };

  return (
    <div className="w-full lg:mt-0 z-10 flex justify-center items-center lg:flex-1 lg:h-full">
      <div className="relative w-full h-[380px] sm:h-[520px] lg:h-full lg:max-h-[70vh] flex items-center justify-center">
        {/* Sol: Hatırlatıcı */}
        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-[118%] lg:-translate-x-[128%] h-[74%] lg:h-[80%] xl:h-[86%] aspect-[1206/2622] mt-4 lg:-mt-6 lg:-rotate-[10deg] z-10 hover:z-40 lg:hover:scale-105 lg:hover:-rotate-6 transition-all duration-500">
          <Phone {...r} sizes="(max-width: 640px) 28vw, (max-width: 1024px) 24vw, 16vw" />
        </div>

        {/* Orta: Ana sayfa */}
        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 h-[90%] lg:h-[94%] xl:h-[98%] aspect-[1206/2622] z-30 hover:scale-[1.03] transition-all duration-500">
          <Phone {...h} priority sizes="(max-width: 640px) 36vw, (max-width: 1024px) 30vw, 20vw" />
        </div>

        {/* Sağ: Karga Kanat */}
        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 translate-x-[18%] lg:translate-x-[28%] h-[74%] lg:h-[80%] xl:h-[86%] aspect-[1206/2622] mt-4 lg:-mt-6 lg:rotate-[10deg] z-20 hover:z-40 lg:hover:scale-105 lg:hover:rotate-6 transition-all duration-500">
          <Phone {...k} sizes="(max-width: 640px) 28vw, (max-width: 1024px) 24vw, 16vw" />
        </div>

        {/* Telefonların üstünde duran etiketler */}
        <Chip className="bottom-[10%] left-0 xl:left-[3%]">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#fff7ed] text-warning">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2Z" />
            </svg>
          </span>
          Unutmadan önce hatırlatır
        </Chip>
        <Chip className="top-[1%] -right-[2%] xl:right-0">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-light text-primary">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7L12 2Zm7 13 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8Z" />
            </svg>
          </span>
          Kanat: adım adım çözüm
        </Chip>
      </div>
    </div>
  );
}
