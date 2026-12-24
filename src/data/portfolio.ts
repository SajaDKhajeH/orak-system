// Owner-approved portfolio content. Add only features that are shipped; planned or preview features stay out.
// Sources: Mahya = the owner's product site (studiomanagement.ir); the shop and the studio site = the owner's
// request of 2026-12-24 and the documentation of the platform they run on.
// `demo: true` marks a site that runs with sample names, pictures and prices; the page says so next to it.

import type { ImageMetadata } from 'astro';
import mahyaAccess from '../assets/portfolio/mahya-access.jpg';
import mahyaAppointment from '../assets/portfolio/mahya-appointment.jpg';
import mahyaBooking from '../assets/portfolio/mahya-booking.jpg';
import mahyaWebsite from '../assets/portfolio/mahya-website.jpg';
import shopCart from '../assets/portfolio/shop-cart-phone.jpg';
import shopHome from '../assets/portfolio/shop-home.jpg';
import shopList from '../assets/portfolio/shop-list.jpg';
import shopPanel from '../assets/portfolio/shop-panel.jpg';
import shopPhone from '../assets/portfolio/shop-phone.jpg';
import shopProduct from '../assets/portfolio/shop-product.jpg';
import studioFilm from '../assets/portfolio/studio-film-phone.jpg';
import studioHome from '../assets/portfolio/studio-home.jpg';
import studioPanel from '../assets/portfolio/studio-panel.jpg';
import studioPhone from '../assets/portfolio/studio-phone.jpg';
import studioWorks from '../assets/portfolio/studio-works.jpg';
import type { Locale } from './site';

export type ProjectId = 'shop' | 'studio' | 'mahya' | 'mahyaSite';
export type CaseId = Exclude<ProjectId, 'mahyaSite'>;

type Pair = readonly [title: string, text: string];
export interface Shot { image: ImageMetadata; alt: string }
export interface Showcase extends Shot { title: string; text: string; phone?: boolean }

interface ProjectText {
  tag: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  desktopAlt: string;
  phoneAlt?: string;
}
export interface CaseText {
  title: string;
  lead: string;
  facts: readonly Pair[];
  problemTitle: string;
  problems: readonly Pair[];
  showcaseTitle: string;
  showcase: readonly Showcase[];
  modulesTitle: string;
  modules: readonly Pair[];
  flowTitle: string;
  flow: readonly Pair[];
  audienceTitle?: string;
  audience?: readonly Pair[];
}
interface Project {
  /** Address of the running site and the host shown to visitors. */
  url: string;
  host: string;
  demo: boolean;
  desktop: ImageMetadata;
  phone?: ImageMetadata;
  text: Record<Locale, ProjectText>;
}

/** Key in `paths` (src/data/site.ts) and last part of the address of each case study. */
export const casePages: Record<CaseId, { pageKey: string; slug: string }> = {
  shop: { pageKey: 'work-shop', slug: 'fabric-shop' },
  studio: { pageKey: 'work-studio', slug: 'photo-studio' },
  mahya: { pageKey: 'mahya', slug: 'mahya' },
};
export const caseIds = Object.keys(casePages) as CaseId[];
export const isCase = (id: ProjectId): id is CaseId => id in casePages;

export const projects: Record<ProjectId, Project> = {
  shop: {
    url: 'https://shop.orak-system.ir/', host: 'shop.orak-system.ir', demo: true, desktop: shopHome, phone: shopPhone,
    text: {
      fa: {
        tag: 'فروشگاه اینترنتی', title: 'فروشگاه پارچه، با خرید متری',
        summary: 'فروشگاهی که پارچه را همان‌طور می‌فروشد که در مغازه فروخته می‌شود: انتخاب رنگ، تعیین متراژ و پرداخت آنلاین، با یک پنل برای همهٔ کارهای فروش.',
        highlights: ['انتخاب متراژ با متر خیاطی روی صفحه', 'جست‌وجو و فیلتر بر اساس رنگ، جنس و کاربرد', 'پنل محصول، سفارش، تخفیف و گزارش فروش'],
        desktopAlt: 'صفحهٔ اصلی فروشگاه پارچه با جست‌وجو و دسته‌بندی‌ها', phoneAlt: 'صفحهٔ یک پارچه در موبایل با قیمت هر متر و انتخاب رنگ',
      },
      en: {
        tag: 'Online shop', title: 'A fabric shop that sells by the metre',
        summary: 'A shop that sells cloth the way a counter does: pick a colour, set the length, pay online. One admin panel runs the whole business behind it.',
        highlights: ['Length picked on an on-screen tape measure', 'Search and filters by colour, material and use', 'Products, orders, discounts and sales reports in one panel'],
        desktopAlt: 'Home page of the Persian fabric shop with search and categories', phoneAlt: 'A fabric on a phone, with its price per metre and colours',
      },
    },
  },
  studio: {
    url: 'https://studio.orak-system.ir/', host: 'studio.orak-system.ir', demo: true, desktop: studioHome, phone: studioPhone,
    text: {
      fa: {
        tag: 'وب‌سایت آتلیه', title: 'سایت آتلیهٔ عکس و فیلم، با نمایش خصوصی فیلم',
        summary: 'نمونه‌کارها جلوی چشم همه‌اند، اما فیلم کامل مراسم فقط با لینک اختصاصی و کد پیامکی باز می‌شود.',
        highlights: ['لینک خصوصی با مهلت مشخص برای هر مشتری', 'شمارهٔ بیننده روی تصویر فیلم', 'پیگیری درخواست‌ها از پنل آتلیه'],
        desktopAlt: 'صفحهٔ اصلی سایت آتلیه با عکس یک زوج در غروب', phoneAlt: 'صفحهٔ اصلی سایت آتلیه در موبایل',
      },
      en: {
        tag: 'Studio website', title: 'A photo and film studio site with private screenings',
        summary: 'The portfolio is open to everyone. Full wedding films open only through a personal link and a code sent by SMS.',
        highlights: ['A private link with an end date for each client', 'The viewer’s number shown over the film', 'Enquiries followed up in the studio’s own panel'],
        desktopAlt: 'Home page of the Persian studio site with a couple at sunset', phoneAlt: 'Home page of the studio site on a phone',
      },
    },
  },
  mahya: {
    url: 'https://studiomanagement.ir', host: 'studiomanagement.ir', demo: false, desktop: mahyaBooking,
    text: {
      fa: {
        tag: 'سامانهٔ تحت وب', title: 'محیا؛ مدیریت آتلیهٔ عکاسی و فیلم‌برداری',
        summary: 'نوبت‌دهی، پروژه‌های عکس و فیلم، امور مالی و مشتریان آتلیه در یک مسیر یکپارچه.',
        highlights: ['تقویم سالن‌ها، شیفت‌ها و ظرفیت روز', 'پیگیری پروژه از عکاسی تا تحویل', 'فاکتور، پرداخت و دسترسی پرسنل'],
        desktopAlt: 'صفحهٔ نوبت‌دهی سامانهٔ محیا با سالن‌ها، شیفت‌ها و ظرفیت روز',
      },
      en: {
        tag: 'Web application', title: 'Mahya: studio management for photo and video',
        summary: 'Booking, photo and film projects, finances and clients in one connected workflow.',
        highlights: ['Halls, shifts and daily capacity in one calendar', 'Projects tracked from shooting to delivery', 'Invoices, payments and staff access'],
        desktopAlt: 'Mahya booking screen in Persian, showing halls, shifts and daily capacity',
      },
    },
  },
  mahyaSite: {
    url: 'https://studiomanagement.ir', host: 'studiomanagement.ir', demo: false, desktop: mahyaWebsite,
    text: {
      fa: {
        tag: 'وب‌سایت معرفی محصول', title: 'وب‌سایت محیا',
        summary: 'صفحهٔ معرفی سامانه با شرح امکانات، تصاویر محیط، پرسش‌های متداول و درخواست دمو.',
        highlights: [], desktopAlt: 'بخش نخست وب‌سایت معرفی محیا',
      },
      en: {
        tag: 'Product website', title: 'The Mahya website',
        summary: 'A Persian product site with features, screenshots, FAQ and demo requests.',
        highlights: [], desktopAlt: 'Opening section of the Persian Mahya product website',
      },
    },
  },
};

export const portfolioCopy = {
  fa: {
    title: 'نمونه‌کارها',
    lead: 'محصولاتی که طراحی و پیاده‌سازی کرده‌ایم: فروشگاه اینترنتی، وب‌سایت و سامانهٔ مدیریت. هر کدام را از نزدیک ببینید.',
    homeEyebrow: 'نمونه‌کارها', homeTitle: 'ساخته‌شده برای کار واقعی', homeAll: 'دیدن همهٔ نمونه‌کارها',
    homeLead: 'فروشگاه اینترنتی، وب‌سایت و سامانهٔ مدیریت؛ از طراحی تا پیاده‌سازی.',
    read: 'شرح نمونه‌کار', visit: 'دیدن سایت', visitHost: 'بازدید از', request: 'پروژه‌ای مشابه می‌خواهید؟',
    demo: 'نسخهٔ نمایشی',
    demoNote: 'فروشگاه پارچه و سایت آتلیه با محتوای نمونه کار می‌کنند؛ نام‌ها، عکس‌ها و قیمت‌ها واقعی نیستند.',
    demoNotes: {
      shop: 'نام، محصولات و قیمت‌ها نمونه‌اند. پرداخت آزمایشی است و سفارشی ارسال نمی‌شود.',
      studio: 'نام آتلیه، عکس‌ها، فیلم‌ها و نظرها نمونه‌اند.',
    },
    problem: 'مسئله', showcase: 'از نزدیک', modules: 'راهکار', flow: 'مسیر کار', audience: 'کاربران',
    zoom: 'تصویر در اندازهٔ کامل', more: 'نمونه‌کارهای دیگر',
    closeTitle: 'کار شما چه شکلی است؟', closeText: 'چند خط دربارهٔ نیازتان بنویسید. پس از بررسی، محدوده و مسیر کار را با هم روشن می‌کنیم.',
  },
  en: {
    title: 'Our work',
    lead: 'Products we have designed and built: an online shop, a studio website and a management system. Take a closer look at each one.',
    homeEyebrow: 'Our work', homeTitle: 'Built for real operations', homeAll: 'See all work',
    homeLead: 'An online shop, a studio website and a management system, from design to working software.',
    read: 'Read the case study', visit: 'Visit the site', visitHost: 'Visit', request: 'Need something similar?',
    demo: 'Demo',
    demoNote: 'The fabric shop and the studio site run on sample content; names, pictures and prices are not real. All interfaces are in Persian.',
    demoNotes: {
      shop: 'The name, products and prices are samples. Payment is a test and no order is shipped. The interface is in Persian.',
      studio: 'The studio’s name, photos, films and reviews are samples. The interface is in Persian.',
    },
    problem: 'The problem', showcase: 'Up close', modules: 'The solution', flow: 'Workflow', audience: 'Who it is for',
    zoom: 'Full-size image', more: 'More of our work',
    closeTitle: 'What does your work look like?', closeText: 'Tell us what you need in a few lines. After a first review we settle the scope and the way forward together.',
  },
} as const;

export const cases: Record<CaseId, Record<Locale, CaseText>> = {
  shop: {
    fa: {
      title: 'پارچه را متری بفروشید، حتی اینترنتی',
      lead: 'فروشگاه کاملی برای پارچه و لوازم خیاطی؛ از پیدا کردن جنس مناسب تا پرداخت، و از آماده کردن بسته تا گزارش فروش.',
      facts: [['نوع', 'فروشگاه اینترنتی'], ['حوزه', 'پارچه و خرازی'], ['زبان', 'فارسی، راست‌به‌چپ'], ['نقش ما', 'طراحی و پیاده‌سازی']],
      problemTitle: 'پارچه، کالای معمولی نیست',
      problems: [
        ['مشتری متراژ را نمی‌داند', 'فروشگاه‌ساز معمولی تعداد می‌پرسد، اما خریدار پارچه باید بداند برای یک مانتو چند متر لازم دارد.'],
        ['هر رنگ، موجودی خودش را دارد', 'یک پارچه ممکن است در سرمه‌ای تمام شده باشد و در شیری هنوز چند متر مانده باشد.'],
        ['فروش فقط سایت نیست', 'قیمت، تخفیف، آماده‌سازی و ارسال باید از یک جا اداره شود، نه با دفتر و چند برنامهٔ جدا.'],
      ],
      showcaseTitle: 'از قفسهٔ پارچه تا میز فروشنده',
      showcase: [
        { image: shopProduct, alt: 'صفحهٔ محصول با رنگ‌ها، قیمت هر متر و انتخاب متراژ', title: 'متر خیاطی روی صفحه', text: 'خریدار نوار متر را می‌کشد یا عدد را می‌نویسد و قیمت همان لحظه حساب می‌شود. حداقل خرید و گام برش هر پارچه هم رعایت می‌شود.' },
        { image: shopList, alt: 'فهرست پارچه‌ها با فیلتر و مرتب‌سازی', title: 'پیدا کردن، بدون دانستن نام پارچه', text: 'جست‌وجو تفاوت نگارش فارسی را می‌فهمد و فیلترها از روی رنگ، جنس، کاربرد و قیمت کار می‌کنند.' },
        { image: shopCart, alt: 'سبد خرید در موبایل با متراژ و جمع قیمت', title: 'سبدی که با موبایل راحت است', text: 'متراژ در خود سبد عوض می‌شود، موجودی دوباره بررسی می‌شود و جمع نهایی پیش از پرداخت روشن است.', phone: true },
        { image: shopPanel, alt: 'پنل مدیریت فروشگاه', title: 'پنلی برای کار هر روز', text: 'محصول، موجودی، سفارش، تخفیف و گزارش فروش در یک پنل فارسی، با راهنما در همان صفحه‌ها.' },
      ],
      modulesTitle: 'هر چه یک فروشگاه لازم دارد',
      modules: [
        ['فروش متری و دانه‌ای', 'متراژ با حداقل و گام مشخص برای پارچه، و تعداد برای لوازم خیاطی.'],
        ['رنگ و موجودی', 'عکس و موجودی جدا برای هر رنگ.'],
        ['تخفیف', 'تخفیف زمان‌دار، قیمت پلکانی و کد تخفیف.'],
        ['پرداخت و سفارش', 'پرداخت آنلاین، پیگیری وضعیت و کد رهگیری ارسال.'],
        ['حساب خریدار', 'ورود با کد پیامکی، سفارش‌های من و نشانی‌های ذخیره‌شده.'],
        ['گزارش‌ها', 'فروش، محصول، خریدار و خریدهای ناتمام، همراه با وضعیت انبار.'],
      ],
      flowTitle: 'از انتخاب پارچه تا تحویل بسته',
      flow: [
        ['انتخاب', 'خریدار پارچه و رنگ را پیدا می‌کند.'],
        ['متراژ', 'طول لازم را با متر یا راهنمای متراژ مشخص می‌کند.'],
        ['پرداخت', 'نشانی و روش ارسال را انتخاب و آنلاین پرداخت می‌کند.'],
        ['ارسال', 'فروشنده سفارش را آماده و کد رهگیری را ثبت می‌کند.'],
      ],
    },
    en: {
      title: 'Selling cloth by the metre, online',
      lead: 'A complete shop for fabric and sewing supplies, from finding the right cloth to paying for it, and from packing the order to reading the sales report.',
      facts: [['Type', 'Online shop'], ['Industry', 'Fabric and haberdashery'], ['Language', 'Persian, right to left'], ['Our role', 'Design and development']],
      problemTitle: 'Fabric is not an ordinary product',
      problems: [
        ['Buyers don’t know the length', 'A standard shop asks how many. Someone buying cloth needs to know how many metres a coat takes.'],
        ['Every colour has its own stock', 'A fabric can be sold out in navy while a few metres remain in ivory.'],
        ['Selling is more than a website', 'Prices, discounts, packing and shipping have to be run from one place, not a notebook and three apps.'],
      ],
      showcaseTitle: 'From the shelf to the seller’s desk',
      showcase: [
        { image: shopProduct, alt: 'Product page with colours, price per metre and length picker', title: 'A tape measure on the page', text: 'Buyers pull the tape or type a number, and the price follows at once. The minimum length and cutting step of each fabric are respected.' },
        { image: shopList, alt: 'List of fabrics with filters and sorting', title: 'Found without knowing its name', text: 'Search copes with the spelling variants of Persian, and filters work by colour, material, use and price.' },
        { image: shopCart, alt: 'Cart on a phone with lengths and the total price', title: 'A cart made for the phone', text: 'Lengths can be changed in the cart, stock is checked again, and the final sum is clear before payment.', phone: true },
        { image: shopPanel, alt: 'Admin panel of the shop', title: 'A panel for daily work', text: 'Products, stock, orders, discounts and sales reports in one Persian panel, with help inside its pages.' },
      ],
      modulesTitle: 'Everything a shop needs',
      modules: [
        ['By the metre or the piece', 'Lengths with a minimum and a step for fabric, counts for sewing supplies.'],
        ['Colours and stock', 'Separate pictures and stock for each colour.'],
        ['Discounts', 'Timed discounts, price steps by quantity and discount codes.'],
        ['Payment and orders', 'Online payment, order status and a shipping tracking code.'],
        ['Buyer accounts', 'Sign-in by SMS code, order history and saved addresses.'],
        ['Reports', 'Sales, products, buyers and unfinished purchases, along with stock levels.'],
      ],
      flowTitle: 'From choosing the cloth to the parcel',
      flow: [
        ['Choose', 'The buyer finds a fabric and a colour.'],
        ['Measure', 'The tape or the length guide settles how much is needed.'],
        ['Pay', 'Address and shipping method are chosen, then paid online.'],
        ['Ship', 'The seller packs the order and records the tracking code.'],
      ],
    },
  },
  studio: {
    fa: {
      title: 'کار آتلیه را نشان بدهید، فیلم مشتری را نه',
      lead: 'وب‌سایتی برای آتلیه‌های عکس و فیلم که نمونه‌کار را به همه نشان می‌دهد و فیلم کامل مراسم را فقط به کسی که باید ببیند.',
      facts: [['نوع', 'وب‌سایت و پنل آتلیه'], ['حوزه', 'عکاسی و فیلم‌برداری'], ['زبان', 'فارسی، راست‌به‌چپ'], ['نقش ما', 'طراحی و پیاده‌سازی']],
      problemTitle: 'مشتری نمونه می‌خواهد، صاحب فیلم حریم خصوصی',
      problems: [
        ['فیلم کامل را نمی‌شود عمومی کرد', 'مشتری تازه می‌خواهد یک مراسم کامل ببیند، اما آن فیلم مال خانوادهٔ دیگری است.'],
        ['فایل فرستاده‌شده برنمی‌گردد', 'فیلمی که در پیام‌رسان فرستاده شود، دست‌به‌دست می‌چرخد و پس گرفتنی نیست.'],
        ['درخواست‌ها گم می‌شوند', 'تماس، حضوری و شبکهٔ اجتماعی هر کدام جایی ثبت می‌شوند و کسی پیگیر همه نیست.'],
      ],
      showcaseTitle: 'سه بخش اصلی سایت',
      showcase: [
        { image: studioWorks, alt: 'صفحهٔ نمونه‌کارهای آتلیه با عکس‌های مراسم', title: 'عکس‌ها حرف اول را می‌زنند', text: 'نمونه‌کارها بر اساس خدمت دسته‌بندی شده‌اند و هر کار صفحهٔ خودش را با عکس‌های بزرگ دارد. حالت تیره، سایت را شبیه سالن نمایش می‌کند.' },
        { image: studioFilm, alt: 'صفحهٔ فیلم خصوصی در موبایل', title: 'نمایش خصوصی با کد پیامکی', text: 'لینک هر مشتری مهلت دارد و هر وقت لازم باشد باطل می‌شود. شمارهٔ بیننده روی تصویر حرکت می‌کند تا کسی فیلم را راحت پخش نکند.', phone: true },
        { image: studioPanel, alt: 'فهرست درخواست‌ها در پنل آتلیه', title: 'هیچ درخواستی جا نمی‌ماند', text: 'درخواست سایت، تلفنی و حضوری در یک فهرست می‌آیند، با مسئول پیگیری، تاریخ بعدی و یادداشت.' },
      ],
      modulesTitle: 'آنچه برای آتلیه ساختیم',
      modules: [
        ['خدمات و نمونه‌کار', 'صفحهٔ جدا برای هر خدمت و هر کار، با عکس و فیلم عمومی.'],
        ['لینک اختصاصی فیلم', 'چند فیلم در یک لینک، با مهلت، تمدید و باطل کردن.'],
        ['آمار تماشا', 'لینک چند بار باز شده و کدام فیلم دیده شده است.'],
        ['مدیریت درخواست', 'وضعیت، مسئول، روز پیگیری و خروجی اکسل.'],
        ['نظرها و پرسش‌ها', 'نظر مشتری، پرسش‌های پرتکرار و معرفی تیم از پنل ویرایش می‌شوند.'],
        ['روشن و تیره', 'دو ظاهر هماهنگ که رنگ اصلی‌شان با رنگ آتلیه عوض می‌شود.'],
      ],
      flowTitle: 'از دیدن سایت تا دیدن فیلم',
      flow: [
        ['آشنایی', 'مشتری خدمات و نمونه‌کارها را در سایت می‌بیند.'],
        ['درخواست', 'فرم کوتاه را پر می‌کند و کد پیگیری می‌گیرد.'],
        ['لینک اختصاصی', 'آتلیه فیلم‌های مناسب را انتخاب می‌کند و لینک می‌فرستد.'],
        ['پیگیری', 'همکار آتلیه می‌بیند فیلم دیده شده و تماس می‌گیرد.'],
      ],
    },
    en: {
      title: 'Show the studio’s work, not the client’s film',
      lead: 'A website for photo and film studios that shows its portfolio to everyone, and the full film of a ceremony only to the person meant to see it.',
      facts: [['Type', 'Website and studio panel'], ['Industry', 'Photo and film'], ['Language', 'Persian, right to left'], ['Our role', 'Design and development']],
      problemTitle: 'New clients want samples, families want privacy',
      problems: [
        ['A full film can’t be public', 'A new client wants to watch a whole ceremony, but that film belongs to another family.'],
        ['A file once sent is gone', 'A film shared in a messenger travels from hand to hand and can’t be taken back.'],
        ['Enquiries get lost', 'Calls, visits and social media all end up in different places, and nobody follows them all.'],
      ],
      showcaseTitle: 'The three main parts',
      showcase: [
        { image: studioWorks, alt: 'Portfolio page of the studio with ceremony photos', title: 'Pictures speak first', text: 'Work is grouped by service, and each piece has its own page with large photos. In dark mode the site feels like a screening room.' },
        { image: studioFilm, alt: 'Private film page on a phone', title: 'Private screenings by SMS code', text: 'Each client’s link has an end date and can be revoked at any time. The viewer’s number moves over the picture, which discourages sharing.', phone: true },
        { image: studioPanel, alt: 'List of enquiries in the studio panel', title: 'No enquiry left behind', text: 'Requests from the site, the phone and the front desk share one list, with a person in charge, a follow-up date and notes.' },
      ],
      modulesTitle: 'What we built for the studio',
      modules: [
        ['Services and portfolio', 'A page for every service and every piece of work, with photos and public films.'],
        ['Private film links', 'Several films in one link, with an end date, extension and revoking.'],
        ['Viewing figures', 'How often a link was opened and which film was watched.'],
        ['Enquiry management', 'Status, person in charge, follow-up day and Excel export.'],
        ['Reviews and questions', 'Client reviews, common questions and the team are edited in the panel.'],
        ['Light and dark', 'Two matching looks that take on the studio’s own colour.'],
      ],
      flowTitle: 'From finding the site to watching the film',
      flow: [
        ['Discover', 'The client sees services and work on the site.'],
        ['Ask', 'A short form is filled in and gives a tracking code.'],
        ['Private link', 'The studio picks suitable films and sends the link.'],
        ['Follow up', 'Staff see that the film was watched, and call.'],
      ],
    },
  },
  mahya: {
    fa: {
      title: 'محیا، پشت صحنهٔ منظم برای آتلیه',
      lead: 'سامانهٔ تحت وب برای مدیریت استودیوهای عکاسی و فیلم‌برداری؛ از اولین رزرو تا تحویل نهایی.',
      facts: [['محصول', 'محیا'], ['بستر', 'تحت وب'], ['حوزه', 'عکاسی و فیلم‌برداری'], ['نقش ما', 'طراحی و پیاده‌سازی']],
      problemTitle: 'وقتی کارها پراکنده‌اند',
      problems: [
        ['ظرفیتی که دیده نمی‌شود', 'برنامهٔ پراکندهٔ سالن‌ها و تیم، پیشنهاد زمان مناسب به مشتری را سخت می‌کند.'],
        ['مشتری‌ای که پیگیری نمی‌شود', 'بدون سابقهٔ منظم، ارتباط با مشتری بعد از تحویل پروژه قطع می‌شود.'],
        ['هزینه‌ای که پنهان می‌ماند', 'فاکتورهای پراکنده و پروژه‌های بی‌وضعیت، دید روشنی از عملکرد نمی‌دهند.'],
      ],
      showcaseTitle: 'نگاهی به داخل محیا',
      showcase: [
        { image: mahyaAppointment, alt: 'پنجرهٔ ثبت نوبت با تاریخ، ساعت، موضوع و بیعانه', title: 'ثبت نوبت همراه با بیعانه', text: 'مشتری، سالن، تاریخ و ساعت در یک پنجره ثبت می‌شوند و بیعانه همان‌جا گرفته می‌شود.' },
        { image: mahyaAccess, alt: 'پنجرهٔ تنظیم دسترسی منوها برای یک نقش', title: 'هر نفر، به اندازهٔ مسئولیتش', text: 'دسترسی هر نقش به بخش‌های سامانه جدا تنظیم می‌شود.' },
      ],
      modulesTitle: 'یک سامانه برای کل چرخهٔ کار',
      modules: [
        ['نوبت‌دهی و سالن', 'تقویم رزرو، شیفت‌ها، ظرفیت سالن‌ها و زمان‌های خالی.'],
        ['پروژهٔ عکس و فیلم', 'پیگیری عکاسی، انتخاب عکس، روتوش، تدوین، آلبوم و تحویل.'],
        ['فاکتور و امور مالی', 'فاکتورها، پرداخت‌ها، مانده‌حساب و هزینه‌های مجموعه.'],
        ['مشتریان و خانواده‌ها', 'پروندهٔ مشتری با سابقهٔ مراجعه، اعضای خانواده و مناسبت‌ها.'],
        ['پیامک', 'اطلاع‌رسانی مراحل پروژه و ارتباط در مناسبت‌هایی مانند تولد و ماهگرد.'],
        ['پرسنل و دسترسی‌ها', 'نقش‌ها، وظایف و سطح دسترسی هر نفر متناسب با مسئولیتش.'],
      ],
      flowTitle: 'از رزرو تا تحویل خاطره‌ها',
      flow: [
        ['ثبت مشتری و نوبت', 'مشتری، سالن، تاریخ و ساعت در یک مسیر مشخص ثبت می‌شوند.'],
        ['خدمات و پرداخت', 'خدمات انتخابی، فاکتور و پیگیری پرداخت‌ها کنار هم قرار می‌گیرند.'],
        ['تولید و اطلاع‌رسانی', 'مراحل آماده‌سازی دنبال می‌شوند و مشتری در جریان می‌ماند.'],
        ['تحویل و ارتباط دوباره', 'پس از تحویل، سابقهٔ مشتری برای ارتباط بعدی در دسترس است.'],
      ],
      audienceTitle: 'برای چه آتلیه‌هایی؟',
      audience: [
        ['کودک و نوزاد', 'نوبت‌های ماهگرد، سابقهٔ خانواده و پیام‌های مناسبتی.'],
        ['عروس و داماد', 'پروژه‌های چندمرحله‌ای، تدوین، آلبوم و تسویه.'],
        ['خانوادگی و پرتره', 'ظرفیت سالن، پروندهٔ مشتری و انتخاب خدمات.'],
        ['چندخدمتی', 'هماهنگی تیم، مراحل تولید و گزارش‌های مدیریتی.'],
      ],
    },
    en: {
      title: 'Mahya keeps the studio’s back office in order',
      lead: 'A web-based management system for photography and videography studios, from the first booking to final delivery.',
      facts: [['Product', 'Mahya'], ['Platform', 'Web'], ['Industry', 'Photo and video studios'], ['Our role', 'Design and development']],
      problemTitle: 'When the work is scattered',
      problems: [
        ['Capacity nobody sees', 'Separate hall and team schedules make it hard to offer clients a suitable time.'],
        ['Clients who slip away', 'Without an organised history, contact ends once a project is delivered.'],
        ['Costs that stay hidden', 'Loose invoices and projects with no status blur the view of performance.'],
      ],
      showcaseTitle: 'A look inside Mahya',
      showcase: [
        { image: mahyaAppointment, alt: 'New appointment dialog in Persian with date, time, subject and deposit', title: 'An appointment with its deposit', text: 'Client, hall, date and time are recorded in one window, and the deposit is taken in the same step.' },
        { image: mahyaAccess, alt: 'Persian dialog setting which menus a role can access', title: 'Access that fits the job', text: 'Each role gets its own set of sections in the system.' },
      ],
      modulesTitle: 'One system for the whole cycle',
      modules: [
        ['Booking and halls', 'Reservation calendar, shifts, hall capacity and open slots.'],
        ['Photo and film projects', 'Track shooting, photo selection, retouching, editing, albums and delivery.'],
        ['Invoicing and finance', 'Invoices, payments, balances and studio expenses.'],
        ['Clients and families', 'Client records with visit history, family members and occasions.'],
        ['SMS messaging', 'Project updates and messages for birthdays and baby milestones.'],
        ['Staff and access', 'Roles, tasks and access levels that match each person’s responsibility.'],
      ],
      flowTitle: 'From booking to delivered memories',
      flow: [
        ['Client and booking', 'Client, hall, date and time are recorded in one clear step.'],
        ['Services and payment', 'Selected services, invoice and payment follow-up stay together.'],
        ['Production and updates', 'Preparation stages are tracked and the client stays informed.'],
        ['Delivery and return', 'After delivery, client history is ready for the next contact.'],
      ],
      audienceTitle: 'Studios it serves',
      audience: [
        ['Children and newborns', 'Monthly milestones, family history and occasion messages.'],
        ['Weddings', 'Multi-stage projects, editing, albums and settlement.'],
        ['Family and portrait', 'Hall capacity, client records and service selection.'],
        ['Multi-service', 'Team coordination, production stages and management reports.'],
      ],
    },
  },
};
