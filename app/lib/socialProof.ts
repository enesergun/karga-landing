// Mağaza puanları ve kullanıcı yorumları. Tamamı App Store / Google Play'deki gerçek
// değerlendirmelerden alınmıştır (son kontrol: 30 Kasım 2026). Metinlerde yalnızca
// yazım/noktalama düzeltildi; anlamı değiştirme, kısaltırken "…" kullan. Kullanıcı adları
// maskelenir (ilk harf + ***); gerçek adı açık yazma. Puanları güncellerken JSON-LD'deki
// aggregateRating değerlerini de (layout.tsx ve satelit-* sayfaları) güncelle.

export const IOS_URL = "https://apps.apple.com/tr/app/karga-sorular%C4%B1-asla-unutma/id6770515165";
export const ANDROID_URL = "https://play.google.com/store/apps/details?id=com.ergunenes.sorucek";

export const ratings = {
  appStore: { value: "4,8", count: 418 },
  googlePlay: { value: "4,8", count: 1220 },
  // JSON-LD için iki mağazanın toplamı
  schema: { ratingValue: "4.8", ratingCount: "1638" },
};

export type Testimonial = {
  name: string;
  store: "App Store" | "Google Play";
  date: string;
  title?: string;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "A*** N.",
    store: "Google Play",
    date: "Eylül 2026",
    text: "Açıkçası çok güzel ve işlevsel bir uygulama. Bir hata defteri oluşturmanın en kolay yolu diyebilirim. Hata defteri yapmaya üşenen bir öğrenci olarak işimi çok kolaylaştırdı. Kesinlikle tavsiye ederim…",
  },
  {
    name: "m***",
    store: "App Store",
    date: "Kasım 2026",
    title: "Harika bir uygulama.",
    text: "Ellerinize emeğinize sağlık, mükemmel bir uygulama olmuş. … Bütün YKS öğrencilerinin bu uygulamayı keşfetmesi lazım.",
  },
  {
    name: "a***",
    store: "App Store",
    date: "Kasım 2026",
    title: "MÜKEMMEL",
    text: "Tam olarak sınav dönemi ihtiyacımı karşılayacak şekilde tasarlanmış, bayıldım 🫶🏻",
  },
  {
    name: "S***",
    store: "Google Play",
    date: "Kasım 2026",
    text: "Uygulamaya bayıldım, hep böyle bir uygulama olsun istiyordum. Gerçekten çok ihtiyacım vardı, görünce çok mutlu oldum. Çok teşekkürler 🥹🙏",
  },
  {
    name: "App Store kullanıcısı",
    store: "App Store",
    date: "Kasım 2026",
    title: "harika",
    text: "Tek kelimeyle harika. Tüm sınıflar bence bu uygulamayı denemeli. Denemelerimi yırtmadığım için çok memnunum.",
  },
  {
    name: "D***",
    store: "App Store",
    date: "Kasım 2026",
    title: "Mükemmel",
    text: "Müthiş uygulama, her gelen güncellemeyle de güzelleşiyor.",
  },
];
