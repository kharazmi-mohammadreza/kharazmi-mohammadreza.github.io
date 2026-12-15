import type { UIStrings } from "../types";

export default {
  nav: {
    home: "خانه",
    posts: "یادداشت‌ها",
    tags: "برچسب‌ها",
    about: "درباره",
    archives: "بایگانی",
    search: "جست‌وجو",
  },
  post: {
    publishedAt: "تاریخ انتشار",
    updatedAt: "به‌روزرسانی",
    sharePostIntro: "این مقاله را به اشتراک بگذارید:",
    sharePostOn: "اشتراک‌گذاری این مقاله در {{platform}}",
    sharePostViaEmail: "اشتراک‌گذاری این مقاله از طریق ایمیل",
    tagLabel: "برچسب‌ها",
    backToTop: "بازگشت به بالا",
    tableOfContents: "فهرست مطالب",
    goBack: "بازگشت",
    editPage: "ویرایش صفحه",
    previousPost: "مقاله قبلی",
    nextPost: "مقاله بعدی",
  },
  pagination: {
    prev: "قبلی",
    next: "بعدی",
    page: "صفحه",
  },
  home: {
    socialLinks: "پیوندهای اجتماعی",
    featured: "منتخب",
    recentPosts: "مقالات اخیر",
    allPosts: "همه مقالات",
  },
  footer: {
    copyright: "کپی‌رایت",
    allRightsReserved: "همه حقوق محفوظ است.",
  },
  pages: {
    tagTitle: "برچسب",
    tagDesc: "همه مقالات با این برچسب",

    tagsTitle: "برچسب‌ها",
    tagsDesc: "همه برچسب‌های استفاده‌شده در مقالات.",

    postsTitle: "یادداشت‌ها",
    postsDesc: "همه مقالات فنی منتشرشده.",

    archivesTitle: "بایگانی",
    archivesDesc: "همه مقالات بایگانی‌شده.",

    searchTitle: "جست‌وجو",
    searchDesc: "جست‌وجوی هر مقاله ...",
  },
  a11y: {
    skipToContent: "پرش به محتوا",
    skipTableOfContents: "پرش به فهرست مطالب",
    openMenu: "باز کردن منو",
    closeMenu: "بستن منو",
    toggleTheme: "تغییر پوسته",
    searchPlaceholder: "جست‌وجوی مقالات...",
    noResults: "نتیجه‌ای یافت نشد",
    goToPreviousPage: "رفتن به صفحه قبلی",
    goToNextPage: "رفتن به صفحه بعدی",
  },
  notFound: {
    title: "۴۰۴ یافت نشد",
    message: "صفحه یافت نشد",
    goHome: "بازگشت به خانه",
  },
} satisfies UIStrings;
