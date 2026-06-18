/**
 * Persian (fa-IR) UI strings. MinaDent is RTL-first; all visible copy lives here
 * so future locales can be added without touching components.
 */

export const fa = {
  appName: 'مینادنت',
  appTagline: 'مدیریت کلینیک دندان‌پزشکی',

  tabs: {
    dashboard: 'داشبورد',
    patients: 'بیماران',
    schedule: 'نوبت‌ها',
    finance: 'مالی',
    more: 'بیشتر',
  },

  dashboard: {
    greetingMorning: 'صبح بخیر',
    greetingAfternoon: 'ظهر بخیر',
    greetingEvening: 'عصر بخیر',
    greetingNight: 'شب بخیر',
    todayIs: 'امروز',
    sectionToday: 'وضعیت امروز',
    sectionFinance: 'وضعیت مالی',
    sectionAlerts: 'هشدارها و کارهای امروز',
    appointmentsToday: 'نوبت‌های امروز',
    newPatientsToday: 'بیماران جدید امروز',
    inTreatment: 'در حال درمان',
    waitlist: 'لیست انتظار',
    todayIncome: 'دریافتی امروز',
    outstandingDebt: 'مانده بدهی بیماران',
    chequesDue: 'چک‌های سررسید نزدیک',
    overdueInstallments: 'اقساط معوق',
    viewAll: 'مشاهده همه',
    clinicHealth: 'سلامت کلینیک',
    noAlerts: 'هیچ هشدار بازی وجود ندارد',
  },

  alerts: {
    overdueLab: 'سفارش لاب سررسید گذشته',
    chequeDueSoon: 'چک نزدیک سررسید',
    installmentOverdue: 'قسط معوق',
    confirmAppointments: 'نوبت‌های امروز نیاز به تأیید دارند',
  },

  patients: {
    title: 'بیماران',
    searchPlaceholder: 'جستجوی نام، موبایل یا شماره پرونده',
    fileNumber: 'شماره پرونده',
    lastVisit: 'آخرین مراجعه',
    balanceDue: 'بدهی',
    noResults: 'بیماری با این مشخصات یافت نشد',
    empty: 'هنوز بیماری ثبت نشده است',
    statusActive: 'فعال',
    statusInTreatment: 'در حال درمان',
    statusArchived: 'بایگانی',
  },

  patientDetail: {
    overview: 'خلاصه پرونده',
    contact: 'اطلاعات تماس',
    mobile: 'موبایل',
    nationalCode: 'کد ملی',
    age: 'سن',
    balance: 'مانده حساب',
    nextAppointment: 'نوبت بعدی',
    noNextAppointment: 'نوبت بعدی ثبت نشده',
    notFound: 'پرونده بیمار یافت نشد',
  },

  schedule: {
    title: 'نوبت‌ها',
    today: 'امروز',
    emptyTitle: 'برنامه‌ریزی نوبت‌ها',
    emptyBody: 'تقویم شمسی، تشخیص تداخل و یادآوری در فاز بعدی فعال می‌شود.',
  },

  finance: {
    title: 'مالی',
    todayIncome: 'دریافتی امروز',
    outstanding: 'مانده بدهی',
    cheques: 'چک‌ها',
    installments: 'اقساط',
    emptyTitle: 'دفتر مالی',
    emptyBody: 'ثبت دریافت، چک، قسط و وجه التزام با ردگیری کامل در فاز مالی اضافه می‌شود.',
  },

  more: {
    title: 'بیشتر',
    settings: 'تنظیمات',
    roles: 'نقش‌ها و دسترسی',
    backup: 'پشتیبان‌گیری',
    about: 'درباره مینادنت',
    version: 'نسخه',
    phase: 'مرحله توسعه',
    phaseValue: 'پایه (Foundation) + داشبورد',
    dataNote: 'داده‌های نمایش‌داده‌شده نمونه‌ی محلی برای ساخت پایه است.',
  },

  common: {
    currencyUnit: 'تومان',
    loading: 'در حال بارگذاری…',
    retry: 'تلاش دوباره',
    back: 'بازگشت',
    person: 'نفر',
    count: 'مورد',
  },
} as const;

export type Strings = typeof fa;
