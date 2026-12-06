// Owner-approved portfolio content. Source: the owner's product site (studiomanagement.ir).
// Add only features that are shipped there; planned or preview features stay out.

export const mahyaSiteUrl = 'https://studiomanagement.ir';

const images = {
  booking: { src: '/images/portfolio/mahya-booking.jpg', width: 1530, height: 786 },
  appointment: { src: '/images/portfolio/mahya-appointment.jpg', width: 536, height: 561 },
  access: { src: '/images/portfolio/mahya-access.jpg', width: 871, height: 761 },
  website: { src: '/images/portfolio/mahya-website.jpg', width: 1440, height: 650 },
};

export const portfolio = {
  fa: {
    title: 'نمونه‌کارها',
    lead: 'محصولاتی که طراحی و پیاده‌سازی کرده‌ایم؛ از سامانهٔ مدیریت تا وب‌سایت معرفی آن.',
    homeEyebrow: 'نمونه‌کارها', homeTitle: 'ساخته‌شده برای کار واقعی', homeAll: 'دیدن همهٔ نمونه‌کارها',
    items: [
      {
        tag: 'سامانهٔ تحت وب',
        title: 'محیا؛ مدیریت آتلیهٔ عکاسی و فیلم‌برداری',
        summary: 'نوبت‌دهی، پروژه‌های عکس و فیلم، امور مالی و مشتریان آتلیه در یک مسیر یکپارچه.',
        action: 'مطالعهٔ نمونه‌کار', external: false,
        image: { ...images.booking, alt: 'صفحهٔ نوبت‌دهی سامانهٔ محیا با سالن‌ها، شیفت‌ها و ظرفیت روز' },
      },
      {
        tag: 'وب‌سایت معرفی محصول',
        title: 'وب‌سایت محیا',
        summary: 'صفحهٔ معرفی سامانه با شرح امکانات، تصاویر محیط، پرسش‌های متداول و درخواست دمو.',
        action: 'بازدید از studiomanagement.ir', external: true,
        image: { ...images.website, alt: 'بخش نخست وب‌سایت معرفی محیا' },
      },
    ],
    mahya: {
      title: 'محیا، پشت صحنهٔ منظم برای آتلیه',
      lead: 'سامانهٔ تحت وب برای مدیریت استودیوهای عکاسی و فیلم‌برداری؛ از اولین رزرو تا تحویل نهایی.',
      visit: 'دیدن جزئیات کامل محصول', request: 'سامانه‌ای مشابه می‌خواهید؟',
      facts: [['محصول', 'محیا'], ['بستر', 'تحت وب'], ['حوزه', 'عکاسی و فیلم‌برداری'], ['نقش ما', 'طراحی و پیاده‌سازی']],
      problemEyebrow: 'مسئله', problemTitle: 'وقتی کارها پراکنده‌اند',
      problems: [
        ['ظرفیتی که دیده نمی‌شود', 'برنامهٔ پراکندهٔ سالن‌ها و تیم، پیشنهاد زمان مناسب به مشتری را سخت می‌کند.'],
        ['مشتری‌ای که پیگیری نمی‌شود', 'بدون سابقهٔ منظم، ارتباط با مشتری بعد از تحویل پروژه قطع می‌شود.'],
        ['هزینه‌ای که پنهان می‌ماند', 'فاکتورهای پراکنده و پروژه‌های بی‌وضعیت، دید روشنی از عملکرد نمی‌دهند.'],
      ],
      modulesEyebrow: 'راهکار', modulesTitle: 'یک سامانه برای کل چرخهٔ کار',
      modules: [
        ['نوبت‌دهی و سالن', 'تقویم رزرو، شیفت‌ها، ظرفیت سالن‌ها و زمان‌های خالی.'],
        ['پروژهٔ عکس و فیلم', 'پیگیری عکاسی، انتخاب عکس، روتوش، تدوین، آلبوم و تحویل.'],
        ['فاکتور و امور مالی', 'فاکتورها، پرداخت‌ها، مانده‌حساب و هزینه‌های مجموعه.'],
        ['مشتریان و خانواده‌ها', 'پروندهٔ مشتری با سابقهٔ مراجعه، اعضای خانواده و مناسبت‌ها.'],
        ['پیامک', 'اطلاع‌رسانی مراحل پروژه و ارتباط در مناسبت‌هایی مانند تولد و ماهگرد.'],
        ['پرسنل و دسترسی‌ها', 'نقش‌ها، وظایف و سطح دسترسی هر نفر متناسب با مسئولیتش.'],
      ],
      flowEyebrow: 'مسیر کار', flowTitle: 'از رزرو تا تحویل خاطره‌ها',
      flow: [
        ['ثبت مشتری و نوبت', 'مشتری، سالن، تاریخ و ساعت در یک مسیر مشخص ثبت می‌شوند.'],
        ['خدمات و پرداخت', 'خدمات انتخابی، فاکتور و پیگیری پرداخت‌ها کنار هم قرار می‌گیرند.'],
        ['تولید و اطلاع‌رسانی', 'مراحل آماده‌سازی دنبال می‌شوند و مشتری در جریان می‌ماند.'],
        ['تحویل و ارتباط دوباره', 'پس از تحویل، سابقهٔ مشتری برای ارتباط بعدی در دسترس است.'],
      ],
      screensEyebrow: 'محیط سامانه', screensTitle: 'نگاهی به داخل محیا',
      screens: [
        { ...images.booking, alt: 'صفحهٔ مدیریت نوبت‌دهی با سالن‌ها، شیفت‌ها و روزهای هفته', caption: 'نوبت‌دهی: سالن‌ها، شیفت‌ها و ظرفیت هر روز در یک نما' },
        { ...images.appointment, alt: 'پنجرهٔ ثبت نوبت با تاریخ، ساعت، موضوع و بیعانه', caption: 'ثبت نوبت همراه با پرداخت بیعانه' },
        { ...images.access, alt: 'پنجرهٔ تنظیم دسترسی منوها برای یک نقش', caption: 'تنظیم دسترسی هر نقش به بخش‌های سامانه' },
      ],
      zoom: 'تصویر در اندازهٔ کامل',
      audienceEyebrow: 'کاربران', audienceTitle: 'برای چه آتلیه‌هایی؟',
      audience: [
        ['کودک و نوزاد', 'نوبت‌های ماهگرد، سابقهٔ خانواده و پیام‌های مناسبتی.'],
        ['عروس و داماد', 'پروژه‌های چندمرحله‌ای، تدوین، آلبوم و تسویه.'],
        ['خانوادگی و پرتره', 'ظرفیت سالن، پروندهٔ مشتری و انتخاب خدمات.'],
        ['چندخدمتی', 'هماهنگی تیم، مراحل تولید و گزارش‌های مدیریتی.'],
      ],
      closeTitle: 'امکانات کامل را در وب‌سایت محیا ببینید', closeText: 'شرح امکانات، تصاویر محیط و درخواست دمو در وب‌سایت محصول در دسترس است.',
    },
  },
  en: {
    title: 'Our work',
    lead: 'Products we have designed and built, from a management system to the website that introduces it.',
    homeEyebrow: 'Our work', homeTitle: 'Built for real operations', homeAll: 'See all work',
    items: [
      {
        tag: 'Web application',
        title: 'Mahya: studio management for photo and video',
        summary: 'Booking, photo and film projects, finances and clients in one connected workflow.',
        action: 'Read the case study', external: false,
        image: { ...images.booking, alt: 'Mahya booking screen in Persian, showing halls, shifts and daily capacity' },
      },
      {
        tag: 'Product website',
        title: 'The Mahya website',
        summary: 'A Persian product site with features, screenshots, FAQ and demo requests.',
        action: 'Visit studiomanagement.ir', external: true,
        image: { ...images.website, alt: 'Opening section of the Persian Mahya product website' },
      },
    ],
    mahya: {
      title: 'Mahya keeps the studio’s back office in order',
      lead: 'A web-based management system for photography and videography studios, from the first booking to final delivery.',
      visit: 'See full product details', request: 'Need a system like this?',
      facts: [['Product', 'Mahya'], ['Platform', 'Web'], ['Industry', 'Photo and video studios'], ['Our role', 'Design and development']],
      problemEyebrow: 'The problem', problemTitle: 'When the work is scattered',
      problems: [
        ['Capacity nobody sees', 'Separate hall and team schedules make it hard to offer clients a suitable time.'],
        ['Clients who slip away', 'Without an organised history, contact ends once a project is delivered.'],
        ['Costs that stay hidden', 'Loose invoices and projects with no status blur the view of performance.'],
      ],
      modulesEyebrow: 'The solution', modulesTitle: 'One system for the whole cycle',
      modules: [
        ['Booking and halls', 'Reservation calendar, shifts, hall capacity and open slots.'],
        ['Photo and film projects', 'Track shooting, photo selection, retouching, editing, albums and delivery.'],
        ['Invoicing and finance', 'Invoices, payments, balances and studio expenses.'],
        ['Clients and families', 'Client records with visit history, family members and occasions.'],
        ['SMS messaging', 'Project updates and messages for birthdays and baby milestones.'],
        ['Staff and access', 'Roles, tasks and access levels that match each person’s responsibility.'],
      ],
      flowEyebrow: 'Workflow', flowTitle: 'From booking to delivered memories',
      flow: [
        ['Client and booking', 'Client, hall, date and time are recorded in one clear step.'],
        ['Services and payment', 'Selected services, invoice and payment follow-up stay together.'],
        ['Production and updates', 'Preparation stages are tracked and the client stays informed.'],
        ['Delivery and return', 'After delivery, client history is ready for the next contact.'],
      ],
      screensEyebrow: 'Inside the product', screensTitle: 'A look at Mahya (Persian interface)',
      screens: [
        { ...images.booking, alt: 'Booking management screen with halls, shifts and weekdays', caption: 'Booking: halls, shifts and daily capacity in one view' },
        { ...images.appointment, alt: 'New appointment dialog with date, time, subject and deposit', caption: 'Booking an appointment with a deposit' },
        { ...images.access, alt: 'Dialog setting which menus a role can access', caption: 'Setting what each role can access' },
      ],
      zoom: 'Full-size image',
      audienceEyebrow: 'Who it is for', audienceTitle: 'Studios it serves',
      audience: [
        ['Children and newborns', 'Monthly milestones, family history and occasion messages.'],
        ['Weddings', 'Multi-stage projects, editing, albums and settlement.'],
        ['Family and portrait', 'Hall capacity, client records and service selection.'],
        ['Multi-service', 'Team coordination, production stages and management reports.'],
      ],
      closeTitle: 'Explore every feature on the Mahya website', closeText: 'Feature details, screenshots and demo requests are available on the product site (in Persian).',
    },
  },
};
