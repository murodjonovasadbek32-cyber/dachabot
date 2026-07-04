# Villagetu — Admin Panel

Dacha bron qilish botidan kelgan mijoz javoblarini professional tarzda ko'rish uchun dashboard.

## Ishga tushirish (development)

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` ochiladi.

## Production build

```bash
npm run build
```

`dist/` papkasi hosil bo'ladi — buni istalgan statik hosting'ga (Netlify, Vercel, GitHub Pages, yoki oddiy VPS + nginx) joylashtirish mumkin.

## Haqiqiy CSV bilan ulash

Ilova birinchi ochilganda **demo ma'lumotlar** bilan ishlaydi (48 ta soxta javob), shunchaki dizaynni ko'rish uchun.

Haqiqiy `javoblar.csv` faylingizni ulash uchun:
1. Dashboard yuqorisidagi "javoblar.csv faylini shu yerga tashlang" oynasiga faylni tashlang yoki bosib tanlang.
2. Ilova avtomatik CSV'ni o'qiydi va barcha statistika, jadval, grafiklarni yangilaydi.

### Botning CSV formatini moslashtirish

Agar botingiz yozayotgan CSV ustun nomlari boshqacha bo'lsa, `src/utils/dataLayer.js` faylidagi `normalizeRow()` funksiyasida ustun nomlarini moslang — u yerda har bir maydon qaysi CSV ustunidan olinishi ko'rsatilgan.

### Avtomatik yangilanish (real vaqt)

Hozirgi versiya faylni qo'lda yuklashga asoslangan (eng oddiy va ishonchli yechim). Agar CSV serverda joylashgan bo'lsa va sahifa avtomatik yangilanib tursin desangiz, `App.jsx`dagi `useEffect` ichiga `setInterval` bilan serverdan CSV faylni `fetch` qilib turadigan kod qo'shish kerak bo'ladi — bu uchun backend (kichik Node/Express serveri yoki statik CSV URL) kerak bo'ladi.

## Papka tuzilishi (Clean Architecture)

```
src/
  components/     — UI komponentlari (faqat ko'rsatish, hech qanday biznes-logika yo'q)
  utils/
    dataLayer.js  — CSV o'qish, normalizatsiya, statistik hisob-kitoblar (Domain/Use-Case qatlami)
    exporters.js  — CSV/Excel/PDF eksport funksiyalari
  data/
    seed.js       — Demo ma'lumot generatori
  App.jsx         — Barcha qismlarni bog'lovchi asosiy komponent (Composition Root)
```

## Texnologiyalar

- React 18 + Vite
- Tailwind CSS (dark mode, glassmorphism)
- Recharts (grafiklar)
- PapaParse (CSV o'qish)
- SheetJS/xlsx (Excel eksport)
- jsPDF + autoTable (PDF eksport)
- lucide-react (ikonkalar)

## Telegram bildirishnomalari haqida eslatma

Sizning Telegram botingiz (`dacha_bot_v2.py`) allaqachon har bir yangi javobni guruhga yuborib turibdi — bu **alohida, mustaqil ishlaydi**. Ushbu dashboard esa **CSV fayldagi barcha tarixiy javoblarni** qulay ko'rish uchun. Ikkalasi bir-birini to'ldiradi: Telegram — tezkor xabar, dashboard — chuqur tahlil va boshqaruv.
