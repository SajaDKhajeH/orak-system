# معماری

## خروجی و رندر

Astro با `output: 'static'`، `trailingSlash: 'always'` و قالب پوشه‌ای build می‌کند. هر مسیر محلی HTML استاتیک می‌شود. `src/pages/index.astro` در ریشه یک صفحهٔ HTML با هدایت JavaScript و meta refresh به `/fa/` تولید می‌کند تا در میزبانی استاتیک بدون تنظیم سرور نیز کار کند.

## ساختار منبع

| مسیر | مسئولیت |
| --- | --- |
| `src/pages/` | مسیرها و تولید صفحات استاتیک |
| `src/layouts/SiteLayout.astro` | قاب HTML، منو، انتخاب زبان، تم، metadata، hreflang و فوتر |
| `src/components/` | نشان، آیکون‌ها و معرفی عنوان صفحه |
| `src/data/site.ts` | متن‌های دو زبانه، نگاشت مسیرها، خدمات، تماس و تنظیمات محصول |
| `src/content.config.ts` | schema مجموعهٔ مقاله‌ها |
| `src/content/blog/` | نوشته‌های Markdown با زبان مشخص در frontmatter |
| `src/scripts/ui.ts` | تغییر تم و منوی موبایل |
| `src/styles/global.css` | توکن‌های رنگ، layout، واکنش‌گرایی و reduced motion |
| `public/` | SVGهای برند، favicon و تصویر نشان حافظ |

## زبان و مسیر

مسیر زبان در segment اول URL قرار دارد. صفحه‌های معمولی از `src/pages/[lang]/[page].astro` و خانه از `[lang]/index.astro` تولید می‌شوند. محصول حافظ و وبلاگ مسیرهای اختصاصی دارند. `SiteLayout` زبان `lang`، جهت `dir`، canonical و hreflang را برای هر سند می‌سازد. برای مقاله، مقصد تغییر زبان به صفحهٔ وبلاگ زبان دیگر fallback می‌شود چون مقالهٔ ترجمه‌شده تضمین نشده است.

## محتوا

متن‌های رابط و محتوای صفحات در `src/data/site.ts` نگه‌داری می‌شوند. مقاله‌ها مجموعهٔ Astro با loader از `src/content/blog/**/*.md` هستند. فیلدهای الزامی frontmatter شامل `lang`، `title`، `description` و `publishedAt` است؛ `draft` پیش‌فرض false دارد. مقالهٔ draft در فهرست و مسیر نهایی تولید نمی‌شود.

## تم و تعامل

CSS variables در `src/styles/global.css` دو تم مستقل را تعریف می‌کند. اسکریپت کوتاه در `<head>` ترجیح ذخیره‌شده یا تم سیستم را پیش از نمایش صفحه اعمال می‌کند. `src/scripts/ui.ts` تغییر تم را در localStorage ذخیره و منوی موبایل را با دکمه، Escape و پیوندها کنترل می‌کند. تعامل‌ها بدون framework کلاینتی نوشته شده‌اند. `SiteLayout.astro` اسکریپت Cloudflare Web Analytics را در `<head>` بارگذاری می‌کند؛ این تنها اسکریپت خارجی است و متن افشای آن در بخش «تحلیل بازدید» صفحهٔ حریم خصوصی (`src/data/site.ts`) قرار دارد.

## تنظیمات و داده‌های خالی

تماس، شبکه‌های اجتماعی و لینک کافه‌بازار در `src/data/site.ts` متمرکزند. اعتبار قالب پیش از نمایش تماس بررسی می‌شود. خالی‌بودن مقصد بازار دکمهٔ دانلود را پنهان می‌کند. نمونه‌کار و testimonial collection ایجاد نشده چون هنوز دادهٔ واقعی وجود ندارد.

## SEO

`SiteLayout` metadata و alternates را تولید می‌کند؛ `@astrojs/sitemap` sitemap را در build می‌سازد و `public/robots.txt` دسترسی خزنده را اعلام می‌کند. JSON-LD فقط برای سازمان و اپلیکیشن، با فیلدهای محدود و بدون آدرس، تلفن، امتیاز یا ادعای انتشار درج می‌شود.
