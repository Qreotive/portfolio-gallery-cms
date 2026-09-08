# Project Memory: Awwwards-Winning Portfolio & Admin Panel

## 1. Proje Özeti
- **Amaç:** Awwwards kalitesinde, niş, minimalist, akıcı animasyonlara sahip dinamik bir portfolyo/vitrin web sitesi ve bunu yönetmek için bir admin paneli.
- **Teknoloji Yığını:** Next.js (App Router), Vanilla CSS / CSS Modules, PostgreSQL, Prisma ORM. Ekstra olarak animasyonlar için Framer Motion ve Lenis (Smooth Scroll) kullanılacak.

## 2. Kurallar
1. **Okuma Zorunluluğu:** Her yeni görevden önce kodu değiştirmeden önce bu dosyayı baştan sona oku.
2. **Sürekli Kayıt:** Veritabanı şemalarını, API uç noktalarını, klasör mimarisini, kurulan eklentileri sürekli buraya kaydet.
3. **Onay Mekanizması:** Kritik bir silme veya büyük mimari değişiklik öncesi kullanıcıdan onay iste.

## 3. Klasör Mimarisi (Planlanan & Uygulanan)
- `src/app/`: Next.js App Router sayfaları. Sayfa geçiş animasyonları için özel `Template` ve `FrozenRouter` (framer-motion ile Next.js uyumu için) kullanıldı.
- `src/components/`: Yeniden kullanılabilir UI bileşenleri (`Header`, `TransitionLink`, `LogoSVG`).
- `src/styles/`: Vanilla CSS dosyaları (global.css, dizayn token'ları).
- `src/lib/`: Prisma client, yardımcı fonksiyonlar.
- `prisma/`: Veritabanı şemaları.

## 4. Önemli Öğrenimler & Çözülen Hatalar (Kritik Bilgiler)
- **Framer Motion Sayfa Geçişleri (Page Transitions):** Next.js App Router'da `AnimatePresence` kullanırken çıkış animasyonlarının (exit animation) düzgün çalışabilmesi için eski sayfanın route context'ini koruyan özel bir `FrozenRouter` bileşeni inşa ettik (`src/components/FrozenRouter.tsx`). Aksi takdirde React patlıyor veya sayfalar kitleniyordu.
- **React Hook Hataları (Header.tsx):** `useTransform` gibi hook'ları hiçbir zaman `if (pathname === '/')` gibi şartlı blokların (conditional) içine koyma! Hook sırası şaştığı için site çöküyordu. Şartlı mantıkları (conditional logic) hook'ların içine taşıyarak (örn. `useTransform(progress, (p) => isHome ? ... : ...)` şeklinde) çözdük.
- **Deploy Süreci:** Proje başarıyla Vercel'e bağlı. `git push origin main` yapıldığında otomatik olarak deploy tetikleniyor.

## 5. Veritabanı Şemaları
- *Henüz tam oluşturulmadı.* (Prisma kuruldu)

## 6. Kurulan Eklentiler / Paketler
- `framer-motion` (Animasyonlar)
- `lenis` (Smooth Scroll)
- `prisma` & `@prisma/client` (Veritabanı)

## 7. Görevler (To-Do)
- [x] Projenin Next.js ile başlatılması.
- [x] Awwwards tarzı animasyonlar için `framer-motion` ve `lenis` kurulumu.
- [x] Özel Wipe Sayfa Geçiş (Transition) efektinin yapılması.
- [x] LogoSVG'nin matematiksel pürüzsüzleştirilmesi ve animasyonu.
- [ ] Veritabanı ve Admin paneli entegrasyonu (Sonraki aşama).
