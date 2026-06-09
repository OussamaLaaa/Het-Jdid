export const siteConfig = {
  name: "هت الجديد للطاقة المتجددة",
  title: "هت الجديد | حلول الطاقة المتجددة في تونس",
  description: "شركة متخصصة في حلول الطاقة الشمسية والكفاءة الطاقية للمنازل والمؤسسات في تونس.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://het-jdid.vercel.app",
  defaultLocale: "ar",
  direction: "rtl" as const,
};

export const navLinks = [
  { href: "#services", label: "الخدمات" },
  { href: "#projects", label: "المشاريع" },
  { href: "#contact", label: "تواصل" },
];

export const services = [
  {
    title: "أنظمة الطاقة الشمسية",
    description: "تصميم وتركيب حلول طاقة شمسية للمنازل والشركات بأداء عالي.",
  },
  {
    title: "حلول التخزين الذكي",
    description: "دمج بطاريات متقدمة لضمان استمرارية الطاقة وتقليل الهدر.",
  },
  {
    title: "الاستشارات والكفاءة",
    description: "تحليل استهلاك الطاقة وتقديم خطة عملية لخفض التكاليف.",
  },
];

export const projects = [
  {
    title: "مجمع سكني - تونس الكبرى",
    summary: "تجهيز 120 وحدة سكنية بالطاقة الشمسية مع نظام مراقبة لحظي.",
    metric: "-45% فاتورة الطاقة",
    image: "/images/project-1.svg",
  },
  {
    title: "مصنع صناعي - سوسة",
    summary: "حل هجين يجمع الألواح الشمسية والتخزين لتحسين الاستقرار.",
    metric: "1.2MW قدرة إنتاج",
    image: "/images/project-2.svg",
  },
  {
    title: "مركز تجاري - صفاقس",
    summary: "تحديث شامل للبنية الطاقية مع منصة متابعة للأداء.",
    metric: "عائد خلال 3.5 سنوات",
    image: "/images/project-3.svg",
  },
];
