export const siteConfig = {
  name: 'ORAK SYSTEM',
  domain: 'https://orak-system.ir',
  tagline: { fa: 'فناوری برای ساختن آینده', en: 'Technology for the Future' },
  // Add only verified, public channels. Empty values are intentionally omitted by the UI.
  contact: {
    phone: '09138613836',
    email: 'khajeh.sajad68@gmail.com',
    telegram: 'https://t.me/SajaDKhajeH',
    whatsapp: '',
    socials: [] as { label: string; url: string }[],
  },
  products: {
    hafez: {
      status: 'awaiting-review' as 'awaiting-review' | 'available',
      bazaarUrl: '',
      logo: '/images/hafez-logo.png',
    },
  },
};

export type Locale = 'fa' | 'en';
export type PageKey = 'about' | 'services' | 'process' | 'contact' | 'faq' | 'privacy' | 'disclaimer';
type HafezStatus = 'awaiting-review' | 'available';

export const paths: Record<string, string> = {
  home: '', about: 'about/', services: 'services/', process: 'process/', contact: 'contact/', 'project-request': 'project-request/',
  portfolio: 'portfolio/', mahya: 'portfolio/mahya/', 'work-shop': 'portfolio/fabric-shop/', 'work-studio': 'portfolio/photo-studio/', hafez: 'products/hafez/', blog: 'blog/', faq: 'faq/', privacy: 'privacy/', disclaimer: 'disclaimer/',
};

export const labels = {
  fa: {
    nav: { home: 'خانه', about: 'درباره ما', services: 'خدمات', portfolio: 'نمونه‌کارها', process: 'فرایند همکاری', hafez: 'اپلیکیشن حافظ', blog: 'وبلاگ', faq: 'پرسش‌های متداول', contact: 'تماس' },
    theme: 'تغییر تم', language: 'English', menu: 'باز کردن منو', closeMenu: 'بستن منو',
    footerLine: 'فناوری برای ساختن آینده', legal: 'پیوندهای حقوقی', servicesLabel: 'خدمات', explore: 'بیشتر بدانید',
  },
  en: {
    nav: { home: 'Home', about: 'About', services: 'Services', portfolio: 'Work', process: 'How we work', hafez: 'Hafez app', blog: 'Journal', faq: 'FAQ', contact: 'Contact' },
    theme: 'Toggle color theme', language: 'فارسی', menu: 'Open menu', closeMenu: 'Close menu',
    footerLine: 'Technology for the Future', legal: 'Legal', servicesLabel: 'Services', explore: 'Explore',
  },
} as const;

export const content = {
  fa: {
    home: {
      eyebrow: 'ORAK SYSTEM · نرم‌افزار، با نگاه به آینده',
      title: 'ایده‌های بزرگ،\nبا مهندسی دقیق ساخته می‌شوند.',
      intro: 'از نخستین طرح تا محصول قابل استفاده؛ نرم‌افزارهایی می‌سازیم که مسئله‌ای واقعی را با دقت، سادگی و نگاه بلندمدت حل می‌کنند.',
      discover: 'خدمات ما',
      note: 'طراحی روشن. مهندسی سنجیده. محصول ماندگار.',
      aboutTitle: 'فناوری باید راه را باز کند.',
      aboutText: 'ORAK SYSTEM برای ساخت راهکارهای نرم‌افزاری شکل گرفته است؛ جایی که شناخت مسئله، طراحی سنجیده و پیاده‌سازی قابل نگهداری در کنار هم قرار می‌گیرند.',
      serviceTitle: 'از مسئله تا راهکار', serviceLead: 'توانایی‌های فنی را متناسب با نیاز واقعی هر پروژه کنار هم می‌گذاریم.',
      productTitle: 'محصولی از خانهٔ ORAK', productLead: 'دیوان حافظ، همراهی آفلاین برای خواندن شعر، شنیدن خوانش‌ها و گرفتن فال.',
      processTitle: 'همکاری، قدم‌به‌قدم', processLead: 'مسیر روشن، از شناخت نیاز تا تحویل و پشتیبانی مورد توافق.',
      blogTitle: 'یادداشت‌ها و دیدگاه‌ها', blogLead: 'جایی برای آموخته‌ها و نگاه‌های فنی ORAK SYSTEM.',
      closeTitle: 'برای شروع، نخست مسئله را بشناسیم.', closeText: 'جزئیات همکاری پس از شناخت نیاز، محدوده و شرایط هر پروژه مشخص می‌شود.',
    },
    about: {
      title: 'دربارهٔ ORAK SYSTEM', lead: 'یک مجموعهٔ نرم‌افزاری با تمرکز بر ساخت راهکارهای کاربردی و قابل نگهداری.',
      philosophyTitle: 'رویکرد ما', philosophy: 'ساخت نرم‌افزار با پرسش سؤال‌های درست شروع می‌شود. پیش از انتخاب فناوری، مسئله و افرادی را که با آن روبه‌رو هستند می‌شناسیم؛ سپس راهکاری طراحی می‌کنیم که روشن، قابل استفاده و متناسب با نیاز باشد.',
      missionTitle: 'مأموریت', mission: 'تبدیل نیازهای واقعی به محصولات و سامانه‌های نرم‌افزاری سنجیده، با مهندسی دقیق و تجربه‌ای ساده برای استفاده‌کننده.',
      visionTitle: 'چشم‌انداز', vision: 'توسعه فناوری‌هایی که به افراد و کسب‌وکارها کمک می‌کنند تا ایده‌های خود را به ابزارهای دیجیتال کاربردی و ماندگار بدل سازند.',
      valuesTitle: 'اصولی که راهنمای کارند', values: [ ['شفافیت', 'تصمیم‌ها، محدوده و مسیر کار باید برای دو طرف روشن باشد.'], ['تناسب', 'راهکار و فناوری را با مسئله هماهنگ می‌کنیم.'], ['نگهداشت‌پذیری', 'کد و ساختار را برای تغییر و رشد آینده آماده می‌کنیم.'], ['احترام به کاربر', 'خوانایی، دسترس‌پذیری و سادگی بخشی از کیفیت محصول‌اند.'] ],
    },
    services: {
      title: 'خدمات نرم‌افزاری', lead: 'از لایهٔ داده تا تجربهٔ کاربر، اجزای لازم برای ساخت یک محصول دیجیتال را فراهم می‌کنیم.',
      pricing: 'هزینهٔ هر پروژه پس از بررسی نیازها، محدوده و الزامات فنی آن مشخص می‌شود. قیمت عمومی برای خدمات درج نشده است.',
      items: [
        { icon: 'web', title: 'وب‌سایت و سامانه‌های تحت وب', intro: 'طراحی و پیاده‌سازی تجربه‌های وب واکنش‌گرا و سامانه‌هایی که در مرورگر در دسترس‌اند.', use: 'معرفی خدمات، ارائهٔ محتوای چندزبانه و ساخت پنل‌ها یا سامانه‌های تحت وب.', benefit: 'دسترسی آسان از دستگاه‌های مختلف و امکان توسعهٔ مرحله‌ای.' },
        { icon: 'mobile', title: 'اپلیکیشن موبایل', intro: 'توسعهٔ اپلیکیشن‌هایی برای همراهی کاربر در کارهای روزمره و دسترسی به قابلیت‌های موبایل.', use: 'محصولات محتوایی، ابزارهای همراه و خدمات دیجیتال.', benefit: 'تجربه‌ای متناسب با استفادهٔ موبایلی و نیازهای واقعی محصول.' },
        { icon: 'code', title: 'پیاده سازی نرم افزار اختصاصی', intro: 'ساخت برنامه‌های متناسب با فرایندهای کاری؛ از ابزارهای داخلی تا سامانه‌های سازمانی.', use: 'اتوماسیون فرایندها، مدیریت اطلاعات، ابزارهای عملیاتی و سرویس‌های نرم‌افزاری.', benefit: 'منطق کسب‌وکار در نرم‌افزاری قرار می‌گیرد که برای همان نیاز طراحی شده است.' },
      ],
    },
    process: {
      title: 'فرایند همکاری', lead: 'هر همکاری با شناخت مسئله و توافق روشن بر مسیر کار پیش می‌رود.',
      steps: [ ['شناخت اولیه', 'درخواست و نیاز کلی را می‌شنویم و پرسش‌های لازم را مطرح می‌کنیم.'], ['تحلیل مسئله', 'کاربران، فرایندها، محدودیت‌ها و هدف پروژه را بررسی می‌کنیم.'], ['تعیین محدوده', 'قابلیت‌ها، اولویت‌ها و مرزهای تحویل را مشخص می‌کنیم.'], ['پیشنهاد فنی و مالی', 'راهکار پیشنهادی، برآورد و فرض‌های اصلی را برای بررسی ارائه می‌کنیم.'], ['توافق', 'شرایط، زمان‌بندی و مسئولیت‌های دو طرف پیش از شروع نهایی می‌شوند.'], ['طراحی و توسعه', 'راهکار را مرحله‌به‌مرحله پیاده‌سازی و دربارهٔ پیشرفت هماهنگ می‌کنیم.'], ['بررسی و آزمایش', 'رفتار محصول را با نیازهای توافق‌شده می‌سنجیم و ایرادها را برطرف می‌کنیم.'], ['تحویل', 'نسخه و موارد توافق‌شده را تحویل می‌دهیم.'], ['پشتیبانی', 'نوع و محدودهٔ پشتیبانی پس از تحویل، متناسب با نیاز و توافق طرفین تعیین می‌شود.'] ],
    },
    contact: { title: 'تماس با ما', lead: 'راه‌های ارتباطی رسمی ORAK SYSTEM.' },
    hafez: {
      title: 'دیوان حافظ، برای خواندن و شنیدن', lead: 'یک همراه فارسی برای بازگشت به شعر حافظ؛ با متن آفلاین، خوانش بیت‌به‌بیت و فال حافظ.',
      sections: [
        ['دیوان، همیشه در دسترس', ['۴۹۵ غزل، ۳۴ قطعه، ۴۲ رباعی، ۳ قصیده و ۱۱۸ شعر منتسب به حافظ', 'مثنوی، ساقی‌نامه و مقدمهٔ جمع‌آورندهٔ دیوان', 'متن اشعار در برنامه قرار دارد و برای خواندن نیازی به اینترنت نیست؛ مصراع‌ها با توجه به اندازهٔ صفحه کنار هم یا زیر هم می‌آیند', 'جست‌وجو در شعرها، بدون حساسیت به اعراب و تفاوت شکل فارسی و عربی کاف و ی'] ],
        ['خوانش صوتی، بیت‌به‌بیت', ['بیش از ۶۰۰ خوانش از غزلیات، قطعات، رباعیات و قصاید', 'خوانشگرانی که در متن معرفی برنامه نام برده شده‌اند: فریدون فرح‌اندوز، محسن لیله‌کوهی و محمدرضا مومن‌نژاد', 'با انتخاب هر بیت پخش از همان‌جا آغاز می‌شود؛ بیت جاری روشن می‌شود و صفحه همراه صدا حرکت می‌کند', 'پلیر کوچک و پلیر کامل با موج صوتی، پرش ۱۰ ثانیه‌ای و سرعت ۰٫۷۵ تا ۲ برابر', 'کنترل پخش از اعلان، صفحهٔ قفل، هدفون و بلوتوث؛ خوانش پخش‌شده برای استفادهٔ آفلاین ذخیره می‌شود', 'با تماس یا جداکردن هدفون، پخش متوقف می‌شود'] ],
        ['فال حافظ', ['انتخاب غزل پس از نیت با گوی نورانی و نمایش نتیجه روی برگ تذهیب‌شده', 'امکان نوشتن اختیاری نیت، دیدن فال‌های گذشته با تاریخ شمسی و اشتراک تصویر', 'بر اساس توضیح برنامه، نیت در برنامه ذخیره نمی‌شود', 'فال برداشتی ادبی و شخصی است و پیش‌گویی یا توصیهٔ قطعی نیست'] ],
        ['خواندن با سلیقهٔ شما', ['حالت‌های روشن، کاغذی و شب', 'تنظیم اندازهٔ قلم و فاصلهٔ سطرها با پیش‌نمایش', 'چیدمان راست‌به‌چپ، اعداد و تاریخ فارسی و قلم وزیرمتن', 'برگزیده‌ها و فهرست تازه‌خوانده‌ها روی گوشی', 'کاهش جلوه‌های حرکتی در صورت فعال بودن تنظیم کاهش حرکت دستگاه'] ],
      ],
      purchaseTitle: 'نسخهٔ کامل و فال', purchaseText: 'نسخهٔ کامل دیوان و قابلیت فال خریدهای جداگانه و یک‌باره‌اند، نه اشتراک. بازیابی خرید نسخهٔ کامل از صفحهٔ بازار انجام می‌شود. در متن فعلی معرفی انتشار برای هر خرید مبلغ ۱۱۰٬۰۰۰ تومان درج شده است؛ پیش از انتشار مبلغ‌ها را با صفحهٔ رسمی بازار تطبیق دهید.',
      freeTitle: 'بخش رایگان', freeText: 'غزل‌های ۱ تا ۵۰، قطعات ۱ تا ۴، رباعیات ۱ تا ۴، قصیدهٔ ۱ و اشعار منتسب ۱ تا ۱۰.',
      privacyTitle: 'حریم خصوصی', privacyText: 'طبق اطلاعات ارائه‌شده برای برنامه، ثبت‌نام و تبلیغ ندارد و برگزیده‌ها، تازه‌خوانده‌ها و تاریخچهٔ فال روی دستگاه می‌مانند. میکروفون اختیاری است و برای نمایش موج صوتی استفاده می‌شود؛ صدا ضبط یا ارسال نمی‌شود.',
      accessTitle: 'دسترسی‌های برنامه', accessText: 'اینترنت برای دریافت و ذخیرهٔ خوانش‌ها و خرید؛ اعلان‌ها در اندروید ۱۳ به بعد برای کنترل پخش؛ و میکروفون اختیاری فقط برای نمایش موج زندهٔ صدا. با رد مجوز میکروفون، سایر بخش‌ها کار می‌کنند.',
      source: 'منبع متن و خوانش‌های صوتی: پروژهٔ گنجور (ganjoor.net).', download: 'دریافت از کافه‌بازار',
    },
    blog: { title: 'وبلاگ', lead: 'یادداشت‌ها و آموخته‌های فنی ORAK SYSTEM.', empty: 'هنوز مقاله‌ای منتشر نشده است.', emptyNote: 'وقتی نوشته‌ای برای انتشار آماده باشد، اینجا خواهید خواند.' },
    faq: {
      title: 'پرسش‌های متداول', lead: 'پاسخ‌هایی دربارهٔ خدمات، برآورد، زمان‌بندی و شروع همکاری.',
      items: [ ['برای شروع همکاری چه اطلاعاتی لازم است؟', 'شرح کوتاهی از مسئله، مخاطبان، هدف مورد انتظار و محدودیت‌های شناخته‌شده کمک می‌کند گفت‌وگوی اولیه دقیق‌تر باشد.'], ['هزینهٔ پروژه چطور مشخص می‌شود؟', 'پس از بررسی نیاز، محدوده، پیچیدگی و الزامات فنی، پیشنهاد و برآورد همان پروژه ارائه می‌شود. قیمت ثابت عمومی درج نشده است.'], ['زمان اجرای پروژه چقدر است؟', 'زمان‌بندی به محدوده و اولویت‌های پروژه بستگی دارد و پس از تحلیل نیازها در پیشنهاد مشخص می‌شود.'], ['آیا می‌توان پروژه را مرحله‌ای توسعه داد؟', 'بله، در صورت تناسب با نیاز پروژه، محدوده می‌تواند به بخش‌ها و اولویت‌های روشن تقسیم شود. این موضوع پیش از شروع توافق می‌شود.'], ['پشتیبانی پس از تحویل چگونه است؟', 'نوع، مدت و محدودهٔ پشتیبانی متناسب با نیاز پروژه و توافق طرفین تعیین می‌شود؛ پشتیبانی رایگان یا نامحدود وعده داده نمی‌شود.'], ['آیا می‌توان فناوری یا نیاز خاصی را درخواست کرد؟', 'نیازها و محدودیت‌های فنی در مرحلهٔ تحلیل بررسی می‌شوند و انتخاب راهکار پس از روشن‌شدن هدف پروژه انجام می‌شود.'] ],
    },
    privacy: {
      title: 'سیاست حفظ حریم خصوصی', lead: 'این صفحه رفتار فعلی وب‌سایت را توضیح می‌دهد.',
      body: [ ['داده‌های شخصی', 'وب‌سایت حساب کاربری ندارد و جز آمار بازدید (بخش «تحلیل بازدید») فقط اطلاعاتی را دریافت می‌کند که خودتان در فرم «ثبت درخواست پروژه» وارد کنید (بخش بعد). راه‌های ارتباطی رسمی در صفحهٔ تماس و فوتر آمده‌اند؛ ارتباط از طریق آن‌ها تابع سیاست حریم خصوصی همان سرویس است.'], ['ثبت درخواست پروژه', 'اگر درخواست پروژه ثبت کنید، اطلاعاتی که خودتان وارد می‌کنید (نام، شماره تماس، جزئیات پروژه و در صورت تمایل بودجه، زمان مورد انتظار و توضیحات) از مرورگر شما به سرور ORAK SYSTEM در api.orak-system.ir ارسال و در آن‌جا نگه‌داری می‌شود. این اطلاعات برای بررسی و پیگیری همان درخواست استفاده می‌شود و به سرویس شخص ثالث ارسال نمی‌شود. محتوای فرم در حافظهٔ مرورگر شما ذخیره نمی‌شود.'], ['تحلیل بازدید', 'وب‌سایت از Cloudflare Web Analytics برای سنجش بازدید و عملکرد صفحه‌ها استفاده می‌کند. این ابزار با اسکریپتی از دامنهٔ Cloudflare بارگذاری می‌شود و داده‌های مربوط به درخواست و زمان بارگذاری صفحه را برای نمایش آمار به Cloudflare می‌فرستد. افزون بر آن، هر بار که صفحه‌ای باز می‌شود، مرورگر شما نشانی آن صفحه (بدون پارامترهای نشانی) و در صورت وجود، دامنهٔ سایتی را که از آن آمده‌اید به api.orak-system.ir می‌فرستد و سرور ORAK SYSTEM همراه آن، آدرس IP و نوع مرورگر و سیستم‌عامل شما (از سرایند User-Agent) و زمان بازدید را برای آمار بازدید ثبت می‌کند. این داده‌ها فقط برای مدیر سایت قابل مشاهده‌اند، به شخص ثالث داده نمی‌شوند و چیزی در مرورگر شما (کوکی یا حافظهٔ محلی) ذخیره نمی‌شود. اگر مرورگر شما «درخواست عدم ردیابی» (Do Not Track) را فعال کرده باشد، این ثبت انجام نمی‌شود.'], ['کوکی و ترجیح تم', 'اسکریپت تحلیل بازدید و ثبت بازدید سایت از کوکی تبلیغاتی استفاده نمی‌کنند. ترجیح تم روشن یا تیره، در صورت انتخاب، فقط در حافظهٔ محلی مرورگر ذخیره می‌شود.'], ['محتوای شخص ثالث', 'وب‌سایت اسکریپت تحلیل را از Cloudflare بارگذاری می‌کند. پیوندهای بیرونی ممکن است تابع سیاست‌های حریم خصوصی مقصد خود باشند.'], ['تغییرات', 'این توضیحات باید هر بار که رفتار جمع‌آوری یا نگهداری داده در سایت تغییر می‌کند، بازبینی و به‌روز شوند.'] ],
    },
    disclaimer: {
      title: 'سلب مسئولیت', lead: 'اطلاعات این وب‌سایت برای معرفی خدمات و محصولات ORAK SYSTEM ارائه می‌شود.',
      body: [ ['برآورد پروژه', 'توضیحات خدمات، پیشنهاد فنی و برآورد اولیه به‌تنهایی تعهد قراردادی ایجاد نمی‌کنند. محدوده، هزینه، زمان‌بندی و پشتیبانی هر پروژه در توافق جداگانه مشخص می‌شوند.'], ['اطلاعات محصول حافظ', 'ویژگی‌ها و قیمت‌های معرفی‌شده بر پایهٔ فایل اطلاعات محصول موجود در پروژه‌اند. وضعیت فعلی محصول «در انتظار بررسی کافه‌بازار» است؛ جزئیات نهایی را باید از صفحهٔ رسمی بازار پس از انتشار بررسی کرد.'], ['پیوندهای بیرونی', 'پیوند به وب‌سایت‌ها و سرویس‌های دیگر تنها برای ارجاع است و محتوای مقصد تحت کنترل ORAK SYSTEM نیست.'], ['به‌روزرسانی', 'محتوا ممکن است همراه با تغییر خدمات یا محصول به‌روزرسانی شود.'] ],
    },
  },
  en: {
    home: {
      eyebrow: 'ORAK SYSTEM · Software, considered for the future',
      title: 'Big ideas deserve\nthoughtful engineering.',
      intro: 'From the first sketch to a working product, we build software that solves real problems with care, clarity, and room to grow.',
      discover: 'Explore our services',
      note: 'Clear design. Considered engineering. Useful products.',
      aboutTitle: 'Technology should open a path.',
      aboutText: 'ORAK SYSTEM builds software solutions by bringing together a clear understanding of the problem, thoughtful design, and maintainable implementation.',
      serviceTitle: 'From challenge to solution', serviceLead: 'We bring the right technical capabilities together around the needs of each project.',
      productTitle: 'A product from ORAK', productLead: 'The Hafez Divan app brings Persian poetry, verse-by-verse recitation, and a Hafez reading together.',
      processTitle: 'A clear way to work together', processLead: 'A considered path from understanding the need to delivery and agreed support.',
      blogTitle: 'Notes and perspectives', blogLead: 'A place for technical learnings and ideas from ORAK SYSTEM.',
      closeTitle: 'Start by understanding the problem.', closeText: 'Scope and terms take shape after we understand the needs of each project.',
    },
    about: {
      title: 'About ORAK SYSTEM', lead: 'A software studio focused on useful, maintainable digital solutions.',
      philosophyTitle: 'How we think', philosophy: 'Good software starts with better questions. Before choosing technology, we learn about the problem and the people who face it. Then we shape a solution that is clear, useful, and suited to the need.',
      missionTitle: 'Mission', mission: 'Turn real needs into thoughtful software products and systems through careful engineering and straightforward user experiences.',
      visionTitle: 'Vision', vision: 'Build technology that helps people and businesses turn ideas into useful, lasting digital tools.',
      valuesTitle: 'Principles that guide our work', values: [ ['Clarity', 'Decisions, scope, and the path ahead should be clear to everyone involved.'], ['Fit', 'We match the solution and technology to the problem.'], ['Maintainability', 'We shape code and structure to accommodate change and future growth.'], ['Respect for users', 'Readability, accessibility, and simplicity are part of product quality.'] ],
    },
    services: {
      title: 'Software services', lead: 'From the data layer to the user experience, we bring together the pieces needed for a digital product.',
      pricing: 'Project fees are scoped after reviewing the needs, boundaries, and technical requirements. We do not publish a one-size-fits-all rate.',
      items: [
        { icon: 'code', title: 'Custom software with C# and .NET', intro: 'Software shaped around the way your team works, from internal tools to business systems.', use: 'Workflow automation, information management, operational tools, and software services.', benefit: 'Your business logic lives in software designed around your needs.' },
        { icon: 'web', title: 'Websites and web applications', intro: 'Responsive web experiences and browser-based systems designed and built for real use.', use: 'Service websites, multilingual content, dashboards, and web applications.', benefit: 'Easy access across devices, with room to grow in stages.' },
        { icon: 'mobile', title: 'Mobile applications', intro: 'Apps that support everyday tasks and make considered use of mobile capabilities.', use: 'Content products, companion tools, and digital services.', benefit: 'An experience shaped around mobile use and the product’s actual needs.' },
        { icon: 'api', title: 'API design and development', intro: 'Clear interfaces that help applications and services communicate.', use: 'Connecting websites, apps, internal services, and other systems.', benefit: 'Well-defined boundaries and a controlled path to integration.' },
        { icon: 'database', title: 'Database design and implementation', intro: 'Organizing data for reliable storage, retrieval, and future change.', use: 'Operational systems, digital products, and data-driven applications.', benefit: 'A considered structure for today’s needs and tomorrow’s changes.' },
      ],
    },
    process: {
      title: 'How we work', lead: 'Every engagement moves forward through a shared understanding of the problem and clear agreements.',
      steps: [ ['Initial conversation', 'We hear the request, understand the broad need, and ask the questions that matter.'], ['Problem analysis', 'We look at users, workflows, constraints, and the outcome the project should support.'], ['Scope', 'We define capabilities, priorities, and the boundaries of delivery.'], ['Technical and commercial proposal', 'We share a proposed approach, estimate, and the assumptions behind them.'], ['Agreement', 'Terms, timing, and responsibilities are settled before work begins.'], ['Design and development', 'We implement the agreed solution in stages and keep progress aligned.'], ['Review and testing', 'We compare the product with the agreed needs and address issues.'], ['Delivery', 'We deliver the agreed release and materials.'], ['Support', 'Support after delivery is defined around the project’s needs and the agreement between both parties.'] ],
    },
    contact: { title: 'Contact', lead: 'Official contact channels for ORAK SYSTEM.' },
    hafez: {
      title: 'The Hafez Divan, to read and hear', lead: 'A Persian companion to Hafez: an offline text, verse-by-verse recitations, and a traditional poetry reading.',
      sections: [
        ['The Divan, always at hand', ['495 ghazals, 34 qet’eh, 42 quatrains, 3 qasidas, and 118 poems attributed to Hafez', 'Masnavi, Saqi-nameh, and the compiler’s introduction', 'Poetry text is included in the app and can be read offline; hemistichs adapt between side-by-side and stacked layouts', 'Search across the poems, with diacritics and Persian/Arabic letter forms normalized'] ],
        ['Verse-by-verse recitation', ['More than 600 recitations of ghazals, qet’eh, quatrains, and qasidas', 'Reciters named in the product brief include Fereydoun Farahandouz, Mohsen Lileh-Kuhi, and Mohammadreza Momen-Nejad', 'Tap a verse to begin there; the current verse is highlighted and the page follows playback', 'Compact and full players include a waveform, 10-second skips, and playback speeds from 0.75× to 2×', 'Playback controls work from notifications, the lock screen, headphones, and Bluetooth; played recitations are saved for offline use', 'Playback pauses when a call arrives or headphones are disconnected'] ],
        ['A Hafez reading', ['A luminous sphere selects a ghazal and the result appears on an illuminated page', 'Optionally write an intention, review past readings with Persian calendar dates, and share an image', 'The app brief says intentions are not stored', 'A reading is a personal literary interpretation, not a prediction or definitive advice'] ],
        ['Reading your way', ['Light, paper, and night themes', 'Adjustable text size and line spacing with a live preview', 'Persian right-to-left layout, Persian numerals and dates, and Vazirmatn typeface', 'Bookmarks and recently read poems stored on the device', 'Reduced motion when that setting is enabled on the device'] ],
      ],
      purchaseTitle: 'Full Divan and readings', purchaseText: 'The full Divan and Hafez readings are separate one-time purchases, not subscriptions. The product brief says the full version can be restored from its Bazaar page. It currently lists each purchase at IRR 1,100,000 (110,000 tomans); confirm prices against the official listing before publication.',
      freeTitle: 'Free selection', freeText: 'Ghazals 1–50, qet’eh 1–4, quatrains 1–4, qasida 1, and attributed poems 1–10.',
      privacyTitle: 'Privacy', privacyText: 'According to the supplied app description, the app has no account system or advertising. Bookmarks, recent poems, and reading history stay on the device. Microphone access is optional and used for an audio visualizer; audio is not recorded or sent.',
      accessTitle: 'App permissions', accessText: 'Internet for downloading and saving recitations and making purchases; notifications on Android 13 and later for playback controls; and optional microphone access only for a live audio visualizer. Other features work without microphone permission.',
      source: 'Poetry text and recitations are sourced from the Ganjoor project (ganjoor.net).', download: 'Get it on Cafe Bazaar',
    },
    blog: { title: 'Journal', lead: 'Technical notes and learnings from ORAK SYSTEM.', empty: 'No articles have been published yet.', emptyNote: 'This is where new writing will appear when it is ready.' },
    faq: {
      title: 'Frequently asked questions', lead: 'Answers about services, estimates, timing, and getting started.',
      items: [ ['What should I prepare before we talk?', 'A short outline of the problem, intended users, desired outcome, and known constraints will make the first conversation more useful.'], ['How are project fees determined?', 'We review the needs, scope, complexity, and technical requirements, then prepare a proposal for that project. There is no general fixed rate.'], ['How long will a project take?', 'Timing depends on scope and priorities. We set a schedule after the needs have been reviewed.'], ['Can a project be delivered in stages?', 'When it fits the project, scope can be divided into clear stages and priorities. We agree on this before work begins.'], ['What support is available after delivery?', 'The type, duration, and scope of support are agreed around the project’s needs. We do not promise free or unlimited support.'], ['Can I request a particular technology?', 'We review technical needs and constraints during analysis, then choose an approach that fits the project goals.'] ],
    },
    privacy: {
      title: 'Privacy policy', lead: 'This page describes how the current website behaves.',
      body: [ ['Personal data', 'The website has no user accounts. Apart from visit statistics (see Analytics) it only receives what you enter yourself in the project request form (next section). Official contact channels are listed on the contact page and in the footer; communication through them is subject to that service’s own privacy policy.'], ['Project request form', 'If you submit a project request, the details you enter (name, phone number, project details and, if you choose, budget, expected delivery time and notes) are sent from your browser to the ORAK SYSTEM server at api.orak-system.ir and kept there. They are used to review and follow up on that request and are not sent to third-party services. The form content is not stored in your browser.'], ['Analytics', 'The website uses Cloudflare Web Analytics to measure page visits and performance. It loads a script from Cloudflare and sends request and page-load timing data to Cloudflare for reporting. In addition, each time a page opens, your browser sends that page’s path (without query parameters) and, if you came from another site, that site’s domain to api.orak-system.ir, and the ORAK SYSTEM server records it together with your IP address, your browser and operating system (from the User-Agent header) and the time of the visit, to produce visit statistics. This data is visible only to the site administrator, is not shared with third parties, and nothing is stored in your browser (no cookie or local storage). If your browser sends the Do Not Track signal, the visit is not recorded.'], ['Cookies and theme preference', 'The analytics script and the visit counter do not use advertising cookies. If selected, the light or dark theme preference is stored only in the browser’s local storage.'], ['Third-party content', 'The site loads its analytics script from Cloudflare. Outbound links may be subject to the destination’s own privacy policy.'], ['Updates', 'Review and update this page whenever the site’s data collection or storage behavior changes.'] ],
    },
    disclaimer: {
      title: 'Disclaimer', lead: 'This website introduces ORAK SYSTEM services and products.',
      body: [ ['Project estimates', 'Service descriptions, technical proposals, and initial estimates do not by themselves create a contractual commitment. Scope, fees, timing, and support are set out in a separate agreement for each project.'], ['Hafez product information', 'The product details and prices on this site are based on the product information file in the project. The app is currently awaiting Cafe Bazaar review; confirm final details on the official listing after release.'], ['External links', 'Links to other websites and services are provided for reference. Their content is outside ORAK SYSTEM’s control.'], ['Updates', 'Content may be updated as services or products change.'] ],
    },
  },
} as const;

export const services = {
  fa: content.fa.services.items,
  en: content.en.services.items,
};

export function localizedPath(lang: Locale, key: string) {
  const segment = paths[key] ?? '';
  return `/${lang}/${segment}`;
}

const hafezStatusLabels: Record<Locale, Record<HafezStatus, string>> = {
  fa: { 'awaiting-review': 'در انتظار بررسی کافه‌بازار', available: 'دریافت از کافه‌بازار' },
  en: { 'awaiting-review': 'Awaiting Cafe Bazaar review', available: 'Available on Cafe Bazaar' },
};

export function hafezStatusLabel(lang: Locale) {
  const ready = siteConfig.products.hafez.status === 'available' && Boolean(bazaarDownloadUrl());
  return hafezStatusLabels[lang][ready ? 'available' : 'awaiting-review'];
}

export function bazaarDownloadUrl() {
  try {
    const url = new URL(siteConfig.products.hafez.bazaarUrl);
    return url.protocol === 'https:' && url.hostname === 'cafebazaar.ir' && /^\/app\/[^/]+/.test(url.pathname)
      ? url.toString()
      : '';
  } catch {
    return '';
  }
}

export function contactChannels(lang: Locale) {
  const contact = siteConfig.contact;
  return [
    contact.phone && /^\+?[\d ()-]{7,}$/.test(contact.phone)
      ? { label: lang === 'fa' ? 'تلفن' : 'Phone', href: `tel:${contact.phone.replace(/[^+\d]/g, '')}` }
      : null,
    contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)
      ? { label: lang === 'fa' ? 'ایمیل' : 'Email', href: `mailto:${contact.email}` }
      : null,
    contact.telegram && /^https:\/\/(t\.me|telegram\.me)\/[\w]+\/?$/.test(contact.telegram)
      ? { label: lang === 'fa' ? 'تلگرام' : 'Telegram', href: contact.telegram }
      : null,
    contact.whatsapp && /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(contact.whatsapp)
      ? { label: 'WhatsApp', href: contact.whatsapp }
      : null,
    ...contact.socials.filter((item) => /^https:\/\//.test(item.url)).map((item) => ({ label: item.label, href: item.url })),
  ].filter((item): item is { label: string; href: string } => Boolean(item));
}
