# معماری

## خروجی و رندر

Astro با `output: 'static'`، `trailingSlash: 'always'` و قالب پوشه‌ای build می‌کند. هر مسیر محلی HTML استاتیک می‌شود. `src/pages/index.astro` در ریشه یک صفحهٔ HTML با هدایت JavaScript و meta refresh به `/fa/` تولید می‌کند تا در میزبانی استاتیک بدون تنظیم سرور نیز کار کند.

## ساختار منبع

| مسیر | مسئولیت |
| --- | --- |
| `src/pages/` | مسیرها و تولید صفحات استاتیک |
| `src/layouts/SiteLayout.astro` | قاب HTML، منو، انتخاب زبان، تم، metadata، hreflang و فوتر |
| `src/components/` | نشان، آیکون‌ها و معرفی عنوان صفحه |
| `src/assets/portfolio/` | تصاویر نمونه‌کارها؛ در build با `astro:assets` به چند اندازهٔ WebP تبدیل می‌شوند |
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

تماس، شبکه‌های اجتماعی و لینک کافه‌بازار در `src/data/site.ts` متمرکزند. اعتبار قالب پیش از نمایش تماس بررسی می‌شود. خالی‌بودن مقصد بازار دکمهٔ دانلود را پنهان می‌کند. نمونه‌کارها در `src/data/portfolio.ts` متمرکزند و در `/[lang]/portfolio/`، صفحهٔ اصلی (هر دو با `WorkCard.astro`) و صفحهٔ شرح هر کار (`src/pages/[lang]/portfolio/[slug].astro`) نمایش داده می‌شوند. `ProjectShot.astro` قاب مرورگر و گوشی را دور تصویرها می‌کشد. testimonial ایجاد نشده چون هنوز دادهٔ واقعی وجود ندارد.

## SEO

`SiteLayout` metadata و alternates را تولید می‌کند؛ `@astrojs/sitemap` sitemap را در build می‌سازد و `public/robots.txt` دسترسی خزنده را اعلام می‌کند. JSON-LD فقط برای سازمان و اپلیکیشن، با فیلدهای محدود و بدون آدرس، تلفن، امتیاز یا ادعای انتشار درج می‌شود.

## شمارندهٔ بازدید و پنل مدیریت

`src/scripts/visit-beacon.ts` (بارگذاری‌شده از `SiteLayout`) در هر بازشدن صفحه مسیر صفحه (بدون query) و دامنهٔ ارجاع‌دهندهٔ بیرونی را با `POST /page-views` به API می‌فرستد؛ API آدرس IP و مرورگر را از خود درخواست ثبت می‌کند. چیزی در مرورگر ذخیره نمی‌شود، با Do Not Track ارسال انجام نمی‌شود و صفحه‌های `/admin/` شمرده نمی‌شوند. آدرس پایهٔ API از `src/data/api.ts` (`PUBLIC_API_BASE_URL`) می‌آید.

`src/pages/admin/index.astro` پنل مدیریت (`https://orak-system.ir/admin/`) را به‌صورت یک صفحهٔ استاتیک می‌سازد؛ `noindex` است، در sitemap نیست و در سایت لینک نشده. منطق در `src/scripts/admin/` است: `api.ts` (تنها لایهٔ ارتباط، با کوکی نشست HttpOnly و `credentials: 'include'`)، `format.ts` (توابع خالص) و `main.ts` (DOM؛ همهٔ داده‌های API با `textContent` درج می‌شوند چون متن درخواست‌ها از بازدیدکنندهٔ ناشناس می‌آید). برچسب‌های فارسی گزینه‌های فرم در زمان build از `src/data/project-request.ts` در صفحه جاسازی می‌شوند. ورود با `POST /sessions` است؛ تنها یک کاربر وجود دارد و نام کاربری/کلمه عبور در backend پیکربندی می‌شود، نه در این مخزن.

## فرم ثبت درخواست پروژه

ورودی‌های فرم: دکمهٔ ثابت هدر در همهٔ صفحه‌ها (تا عرض 680px به نوار پایین صفحه تبدیل می‌شود و در خود صفحهٔ فرم نمایش داده نمی‌شود)، هیرو و بخش پایانی صفحهٔ اصلی، و انتهای صفحه‌های خدمات و فرایند همکاری.

صفحهٔ `src/pages/[lang]/project-request.astro` (کلید مسیر `project-request`) فرم را سمت سرور رندر می‌کند؛ هر سه بخش اختصاصی (وب‌سایت، ویندوز، اندروید) در HTML هستند و بخش‌های غیرفعال `hidden` و `disabled` می‌شوند.

| مسیر | مسئولیت |
| --- | --- |
| `src/data/project-request.ts` | تعریف مرکزی فیلدها، گزینه‌ها (با شناسهٔ پایدار)، متن دوزبانه و تنظیم API |
| `src/scripts/project-request/schema.ts` | نوع‌های مشترک و ثابت `OTHER` |
| `src/scripts/project-request/logic.ts` | نرمال‌سازی، اعتبارسنجی و ساخت payload (بدون DOM) |
| `src/scripts/project-request/api.ts` | تنها لایهٔ ارتباط با API؛ فقط پاسخ 2xx که `id` ارسال‌شده را برگرداند موفق است |
| `src/scripts/project-request/form.ts` | اتصال به DOM، focus و aria-live |
| `tests/` | تست‌های `node:test` برای logic و api (`npm run test`) |

آدرس پایه با `PUBLIC_API_BASE_URL` در زمان build قابل تغییر است (پیش‌فرض `https://api.orak-system.ir`، مسیر `POST /project-requests`). شناسه‌های گزینه‌ها باید با `ProjectRequestCatalog.cs` در backend هم‌خوان بمانند. `clientRequestId` (UUID) کلید idempotency در بدنهٔ درخواست است، نه هدر، تا نیاز به preflight اضافه نشود؛ با ارسال مجدد همان محتوا درخواست دوباره ثبت نمی‌شود. اطلاعات فرم در مرورگر ذخیره یا log نمی‌شود.
