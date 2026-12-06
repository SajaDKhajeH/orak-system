# ORAK SYSTEM

وب‌سایت فارسی و انگلیسی ORAK SYSTEM برای معرفی خدمات نرم‌افزاری و اپلیکیشن دیوان حافظ. پیاده‌سازی با Astro و خروجی استاتیک است؛ فایل‌های قابل انتشار در `dist/` ساخته می‌شوند.

## اجرای سریع

پیش‌نیاز: Node.js سازگار با نسخهٔ Astro ثبت‌شده در lockfile و npm.

```powershell
npm install
npm run dev
npm run check
npm run build
npm run preview
```

صفحات اصلی از `/fa/` و `/en/` در دسترس‌اند. برای راه‌اندازی و میزبانی، [DEPLOYMENT.md](./DEPLOYMENT.md) را بخوانید.

## راهنمای نگهداری

- معماری و ساختار پوشه‌ها: [ARCHITECTURE.md](./ARCHITECTURE.md)
- اصول کار عامل هوش مصنوعی و دستورات پروژه: [AGENTS.md](./AGENTS.md)
- تغییر متن‌ها و ترجمه‌ها، افزودن محصول/مقاله، ورود اطلاعات تماس و شبکه‌های اجتماعی، و جایگزینی نشان یا فونت: [CONTENT_GUIDE.md](./CONTENT_GUIDE.md)
- تغییر رنگ‌های برند: توکن‌های CSS در `src/styles/global.css`
- افزودن نمونه‌کار: [CONTENT_GUIDE.md](./CONTENT_GUIDE.md). نظر مشتری فعلاً منتشر نمی‌شود؛ موارد لازم در [TODO.md](./TODO.md) آمده‌اند.
- فعال‌کردن لینک دانلود حافظ: `siteConfig.products.hafez.bazaarUrl` در `src/data/site.ts` فقط پس از دریافت مقصد رسمی.
- سیاست دامنه، HTTPS و هدایت `/` به `/fa/`: [DEPLOYMENT.md](./DEPLOYMENT.md)
- تصمیم‌های فنی پایدار: [DECISIONS.md](./DECISIONS.md)
- وضعیت و اطلاعات لازم از مالک: [TODO.md](./TODO.md)
