// Single source of truth for the project-request form: field definitions, option ids, copy, and API contract.
// Option ids are the values sent to the API; they must match the backend allow-list
// (backend/Application/Orak/ProjectRequest/ProjectRequestCatalog.cs). Labels are display-only.
//
// This module must stay free of Astro/Vite-only APIs (import.meta.env) so Node can import it in tests.

import { OTHER, type ChoiceField, type L, type Locale, type Option, type ProjectTypeDef } from '../scripts/project-request/schema.ts';

export { OTHER };
export type { ChoiceField, L, Locale, Option, ProjectTypeDef };

/** Where the request is sent. The base URL can be overridden at build time with PUBLIC_API_BASE_URL. */
export const projectRequestApi = {
  defaultBaseUrl: 'https://api.orak-system.ir',
  path: '/project-requests',
  timeoutMs: 20_000,
} as const;

const o = (id: string, fa: string, en: string): Option => ({ id, label: { fa, en } });
const other = o(OTHER, 'سایر موارد', 'Other');

const uiStyle: ChoiceField = {
  key: 'uiStyle', control: 'radio', legend: { fa: 'سبک طراحی رابط کاربری', en: 'User interface style' },
  options: [
    o('simple', 'ساده و کاربردی', 'Simple and practical'), o('modern', 'مدرن و حرفه‌ای', 'Modern and polished'),
    o('custom', 'طراحی کاملاً اختصاصی', 'Fully custom design'), o('undecided', 'هنوز تصمیم نگرفته‌ام', 'Not decided yet'),
  ],
};

export const projectTypes: ProjectTypeDef[] = [
  {
    id: 'website',
    label: { fa: 'طراحی و توسعه وب‌سایت', en: 'Website design & development' },
    summary: { fa: 'وب‌سایت شرکتی، فروشگاهی، آموزشی و سامانه‌های تحت وب', en: 'Corporate, shop, learning and web-based systems' },
    fields: [
      {
        key: 'category', control: 'select', required: true, legend: { fa: 'نوع وب‌سایت', en: 'Type of website' },
        otherKey: 'categoryOther', otherLabel: { fa: 'نوع وب‌سایت را توضیح دهید', en: 'Describe the type of website' },
        options: [
          o('corporate', 'شرکتی', 'Corporate'), o('shop', 'فروشگاهی', 'Online shop'), o('portfolio', 'شخصی و رزومه', 'Personal / portfolio'),
          o('news', 'خبری و مجله‌ای', 'News / magazine'), o('education', 'آموزشی', 'Education'), o('service', 'خدماتی', 'Services'),
          o('portal', 'پورتال سازمانی', 'Organisation portal'), other,
        ],
      },
      {
        key: 'features', control: 'checkbox', legend: { fa: 'امکانات موردنیاز', en: 'Features you need' },
        otherKey: 'featuresOther', otherLabel: { fa: 'سایر امکانات را بنویسید', en: 'List the other features' },
        options: [
          o('admin-panel', 'پنل مدیریت محتوا', 'Content admin panel'), o('blog', 'وبلاگ', 'Blog'), o('online-shop', 'فروشگاه و سبد خرید', 'Shop and cart'),
          o('online-payment', 'پرداخت آنلاین', 'Online payment'), o('user-accounts', 'حساب کاربری', 'User accounts'),
          o('multilingual', 'چندزبانه', 'Multilingual'), o('seo', 'بهینه‌سازی برای موتور جست‌وجو', 'SEO'),
          o('contact-forms', 'فرم‌های تماس و ثبت‌نام', 'Contact and sign-up forms'), o('booking', 'رزرو و نوبت‌دهی', 'Booking'),
          o('live-chat', 'گفت‌وگوی آنلاین', 'Live chat'), o('api-integration', 'اتصال به سامانه‌های دیگر', 'Integration with other systems'),
          { id: OTHER, label: { fa: 'سایر امکانات', en: 'Other features' } },
        ],
      },
      {
        key: 'designType', control: 'radio', legend: { fa: 'نوع طراحی', en: 'Design approach' },
        options: [
          o('custom', 'طراحی اختصاصی', 'Custom design'), o('template', 'طراحی مبتنی بر قالب آماده', 'Based on a ready-made template'),
          o('undecided', 'هنوز تصمیم نگرفته‌ام', 'Not decided yet'),
        ],
      },
    ],
  },
  {
    id: 'windows',
    label: { fa: 'توسعه نرم‌افزار ویندوز', en: 'Windows software' },
    summary: { fa: 'نرم‌افزار حسابداری، انبارداری، اتوماسیون و ابزارهای سازمانی', en: 'Accounting, inventory, automation and business tools' },
    fields: [
      {
        key: 'category', control: 'select', required: true, legend: { fa: 'نوع و هدف نرم‌افزار', en: 'Type and purpose of the software' },
        otherKey: 'categoryOther', otherLabel: { fa: 'نوع نرم‌افزار را توضیح دهید', en: 'Describe the type of software' },
        options: [
          o('accounting', 'حسابداری و مالی', 'Accounting and finance'), o('business-management', 'مدیریت کسب‌وکار', 'Business management'),
          o('sales-inventory', 'فروش و انبارداری', 'Sales and inventory'), o('crm', 'مدیریت مشتریان (CRM)', 'Customer management (CRM)'),
          o('office-automation', 'اتوماسیون اداری', 'Office automation'), o('enterprise', 'نرم‌افزار سازمانی', 'Enterprise software'),
          o('custom', 'نرم‌افزار اختصاصی', 'Custom software'), other,
        ],
      },
      {
        key: 'features', control: 'checkbox', legend: { fa: 'امکانات و قابلیت‌های موردنیاز', en: 'Features you need' },
        otherKey: 'featuresOther', otherLabel: { fa: 'سایر امکانات را بنویسید', en: 'List the other features' },
        options: [
          o('user-management', 'مدیریت کاربران', 'User management'), o('roles-permissions', 'نقش‌ها و سطح دسترسی', 'Roles and permissions'),
          o('reports', 'گزارش‌گیری', 'Reporting'), o('printing', 'چاپ فاکتور و گزارش', 'Printing'), o('backup', 'پشتیبان‌گیری از اطلاعات', 'Data backup'),
          o('import-export', 'ورود و خروج داده (Excel و ...)', 'Data import / export (Excel, ...)'), o('multi-user-network', 'کار تحت شبکه', 'Network use'),
          o('licensing', 'مدیریت لایسنس', 'Licensing'), o('auto-update', 'به‌روزرسانی خودکار', 'Automatic updates'),
          o('api-integration', 'اتصال به سامانه‌های دیگر', 'Integration with other systems'),
          { id: OTHER, label: { fa: 'سایر امکانات', en: 'Other features' } },
        ],
      },
      {
        key: 'userMode', control: 'radio', legend: { fa: 'تعداد کاربران و نحوه استفاده', en: 'Number of users' },
        options: [o('single-user', 'تک‌کاربره', 'Single user'), o('multi-user', 'چندکاربره', 'Multiple users'), o('undecided', 'هنوز مشخص نیست', 'Not decided yet')],
      },
      { ...uiStyle, legend: { fa: 'نوع رابط کاربری', en: 'User interface style' } },
    ],
  },
  {
    id: 'android',
    label: { fa: 'توسعه اپلیکیشن اندروید', en: 'Android app' },
    summary: { fa: 'اپلیکیشن فروشگاهی، خدماتی، آموزشی، سازمانی و رزرو', en: 'Shop, service, learning, business and booking apps' },
    fields: [
      {
        key: 'category', control: 'select', required: true, legend: { fa: 'نوع و هدف اپلیکیشن', en: 'Type and purpose of the app' },
        otherKey: 'categoryOther', otherLabel: { fa: 'نوع اپلیکیشن را توضیح دهید', en: 'Describe the type of app' },
        options: [
          o('shop', 'فروشگاهی', 'Shop'), o('service', 'خدماتی', 'Services'), o('education', 'آموزشی', 'Education'), o('enterprise', 'سازمانی', 'Enterprise'),
          o('social', 'شبکه اجتماعی و ارتباطی', 'Social / messaging'), o('booking', 'رزرو و نوبت‌دهی', 'Booking and appointments'),
          o('business-management', 'مدیریت کسب‌وکار', 'Business management'), o('custom', 'اپلیکیشن اختصاصی', 'Custom app'), other,
        ],
      },
      {
        key: 'features', control: 'checkbox', legend: { fa: 'امکانات و قابلیت‌های موردنیاز', en: 'Features you need' },
        otherKey: 'featuresOther', otherLabel: { fa: 'سایر امکانات را بنویسید', en: 'List the other features' },
        options: [
          o('user-accounts', 'ثبت‌نام و حساب کاربری', 'Sign-up and accounts'), o('push-notifications', 'اعلان (Push)', 'Push notifications'),
          o('online-payment', 'پرداخت آنلاین', 'Online payment'), o('maps-location', 'نقشه و موقعیت مکانی', 'Maps and location'),
          o('offline-mode', 'کار آفلاین', 'Offline mode'), o('camera-media', 'دوربین و رسانه', 'Camera and media'), o('chat', 'پیام‌رسانی', 'Chat'),
          o('admin-panel', 'پنل مدیریت', 'Admin panel'), o('store-publishing', 'انتشار در بازار اپلیکیشن', 'Store publishing'),
          o('api-integration', 'اتصال به سامانه‌های دیگر', 'Integration with other systems'),
          { id: OTHER, label: { fa: 'سایر امکانات', en: 'Other features' } },
        ],
      },
      {
        key: 'audience', control: 'checkbox', legend: { fa: 'مخاطبان و کاربران اپلیکیشن', en: 'Who will use the app' },
        otherKey: 'audienceOther', otherLabel: { fa: 'مخاطبان را توضیح دهید', en: 'Describe the audience' },
        options: [
          o('general-users', 'عموم کاربران', 'General public'), o('business-customers', 'مشتریان یک کسب‌وکار', 'Customers of a business'),
          o('organization-staff', 'کارکنان یک سازمان', 'Staff of an organisation'), o('limited-users', 'کاربران محدود و مشخص', 'A small, known group'), other,
        ],
      },
      { ...uiStyle },
    ],
  },
];

export const deliveryTimes: Option[] = [
  o('under-1-month', 'کمتر از ۱ ماه', 'Under 1 month'), o('1-3-months', '۱ تا ۳ ماه', '1–3 months'), o('3-6-months', '۳ تا ۶ ماه', '3–6 months'),
  o('over-6-months', 'بیش از ۶ ماه', 'Over 6 months'), o('flexible', 'انعطاف‌پذیر', 'Flexible'),
];

export const projectRequestCopy = {
  fa: {
    title: 'ثبت درخواست پروژه',
    lead: 'نوع پروژه را انتخاب کنید و نیاز خود را کوتاه توضیح دهید. پس از بررسی، در صورت نیاز با شما تماس می‌گیریم.',
    typeLegend: 'چه پروژه‌ای دارید؟', typeHint: 'ابتدا نوع پروژه را انتخاب کنید تا فیلدهای مرتبط نمایش داده شوند.',
    detailsTitle: 'جزئیات پروژه', applicantTitle: 'اطلاعات شما', optional: 'اختیاری', required: 'الزامی',
    fullName: 'نام و نام خانوادگی', phone: 'شماره موبایل یا تلفن', phoneHint: 'مثلاً ۰۹۱۲۳۴۵۶۷۸۹ یا ۰۲۱۸۸۸۸۸۸۸۸',
    budget: 'بودجه تقریبی (تومان)', budgetHint: 'اختیاری؛ فقط برای برآورد اولیه.',
    delivery: 'زمان مورد انتظار تحویل', deliveryNone: 'مشخص نیست',
    deliveryHint: 'این زمان فقط پیشنهاد شماست و برای ORAK SYSTEM تعهدی ایجاد نمی‌کند.',
    description: 'توضیحات تکمیلی', descriptionHint: 'هر چیزی که فکر می‌کنید برای درک پروژه مفید است.',
    choose: 'انتخاب کنید',
    privacyNote: 'اطلاعات تماس شما فقط برای بررسی و پیگیری همین درخواست استفاده می‌شود.',
    privacyLink: 'حریم خصوصی',
    submit: 'ثبت درخواست', submitting: 'در حال ارسال…',
    successTitle: 'درخواست شما ثبت شد',
    success: 'درخواست شما با موفقیت ثبت شد. کارشناسان ORAK SYSTEM در صورت نیاز با شما تماس خواهند گرفت.',
    another: 'ثبت درخواست دیگر', fieldsShown: 'فیلدهای «{type}» نمایش داده شد.',
    errors: {
      typeRequired: 'نوع پروژه را انتخاب کنید.',
      fullNameRequired: 'نام و نام خانوادگی را وارد کنید.', fullNameLong: 'نام خیلی طولانی است.',
      phoneRequired: 'شماره تماس را وارد کنید.', phoneInvalid: 'شماره تماس معتبر نیست. حداقل ۷ رقم وارد کنید.',
      budgetNegative: 'بودجه نمی‌تواند منفی باشد.', budgetInvalid: 'بودجه را فقط با عدد وارد کنید.', budgetLarge: 'مقدار بودجه بیش از حد بزرگ است.',
      categoryRequired: 'یکی از گزینه‌ها را انتخاب کنید.', otherRequired: 'لطفاً توضیح دهید.', textLong: 'متن خیلی طولانی است.',
      summary: 'لطفاً اطلاعات واردشده را بررسی کنید.', rejected: 'این مقدار پذیرفته نشد.',
      network: 'ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید.',
      timeout: 'پاسخی از سرور دریافت نشد. ممکن است درخواست شما ثبت شده باشد؛ می‌توانید دوباره ارسال کنید، ثبت تکراری انجام نمی‌شود.',
      rateLimited: 'تعداد درخواست‌ها زیاد بوده است. لطفاً چند دقیقه بعد دوباره تلاش کنید.',
      invalidResponse: 'نتیجهٔ ثبت درخواست مشخص نیست. می‌توانید دوباره ارسال کنید؛ ثبت تکراری انجام نمی‌شود.',
      generic: 'در ثبت درخواست مشکلی پیش آمد. لطفاً کمی بعد دوباره تلاش کنید.',
    },
  },
  en: {
    title: 'Request a project',
    lead: 'Choose the kind of project and tell us briefly what you need. After reviewing it, we will get in touch if needed.',
    typeLegend: 'What do you need?', typeHint: 'Choose a project type first and the relevant questions will appear.',
    detailsTitle: 'Project details', applicantTitle: 'About you', optional: 'optional', required: 'required',
    fullName: 'Full name', phone: 'Mobile or phone number', phoneHint: 'For example 09123456789 or 02188888888',
    budget: 'Approximate budget (Toman)', budgetHint: 'Optional; only for a first estimate.',
    delivery: 'Expected delivery time', deliveryNone: 'Not sure',
    deliveryHint: 'This is only your preference and does not create a commitment for ORAK SYSTEM.',
    description: 'Additional details', descriptionHint: 'Anything that helps us understand the project.',
    choose: 'Choose…',
    privacyNote: 'Your contact details are used only to review and follow up on this request.',
    privacyLink: 'Privacy policy',
    submit: 'Submit request', submitting: 'Sending…',
    successTitle: 'Your request was received',
    success: 'Your request was submitted successfully. The ORAK SYSTEM team will contact you if needed.',
    another: 'Submit another request', fieldsShown: 'Questions for “{type}” are now shown.',
    errors: {
      typeRequired: 'Choose a project type.',
      fullNameRequired: 'Enter your full name.', fullNameLong: 'The name is too long.',
      phoneRequired: 'Enter a phone number.', phoneInvalid: 'This phone number looks invalid. Enter at least 7 digits.',
      budgetNegative: 'The budget cannot be negative.', budgetInvalid: 'Enter the budget using digits only.', budgetLarge: 'The budget is too large.',
      categoryRequired: 'Choose one of the options.', otherRequired: 'Please describe it.', textLong: 'This text is too long.',
      summary: 'Please check the information you entered.', rejected: 'This value was not accepted.',
      network: 'Could not reach the server. Check your internet connection and try again.',
      timeout: 'The server did not respond. Your request may have been received; you can send it again and it will not be duplicated.',
      rateLimited: 'Too many requests. Please try again in a few minutes.',
      invalidResponse: 'We could not confirm that the request was received. You can send it again; it will not be duplicated.',
      generic: 'Something went wrong while submitting your request. Please try again shortly.',
    },
  },
} as const satisfies Record<Locale, unknown>;

export type ProjectRequestCopy = (typeof projectRequestCopy)[Locale];
