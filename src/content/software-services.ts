export const softwareServices = {
  fa: {
    nav: "خدمات تیم",
    index: "D —",
    eyebrow: "توسعه و مهندسی نرم‌افزار",
    title: "راهکارهای دیجیتال، از ایده تا اجرا.",
    intro: "تیم ما می‌تواند در طراحی و توسعه وب‌سایت، ساخت ابزارهای نرم‌افزاری و ساده‌سازی فرایندهای کسب‌وکار همراه شما باشد.",
    groups: [
      { number: "01", title: "توسعه وب‌سایت", description: "ساخت و توسعه تجربه‌های وب متناسب با نیاز کسب‌وکار.", items: ["طراحی و پیاده‌سازی صفحات وب با HTML و CSS", "توسعه و مدیریت وب‌سایت‌های WordPress", "پیاده‌سازی رابط‌ها و صفحات با Next.js"] },
      { number: "02", title: "برنامه‌نویسی و اتوماسیون", description: "تبدیل نیازهای مشخص و کارهای تکراری به ابزارهای کاربردی.", items: ["توسعه اسکریپت‌ها و ابزارهای اختصاصی با Python", "پیاده‌سازی قابلیت‌ها و منطق نرم‌افزاری با C#", "بهینه‌سازی گردش کار با کمک ابزارهای هوش مصنوعی"] },
      { number: "03", title: "راهکارهای نرم‌افزاری", description: "بررسی مسئله و انتخاب مسیر فنی مناسب برای محصول یا فرایند.", items: ["تحلیل نیاز و بررسی امکان‌پذیری راهکار", "ساده‌سازی فرایندها و اتصال ابزارهای کاری", "بهبود و توسعه تدریجی محصولات دیجیتال"] },
    ],
    skillsTitle: "مهارت‌های مهندسی نرم‌افزار",
    skills: [{ name: "Python", level: "پیشرفته" }, { name: "HTML & CSS", level: "پیشرفته" }, { name: "WordPress", level: "پیشرفته" }, { name: "C#", level: "متوسط" }, { name: "Next.js", level: "مقدماتی" }, { name: "ابزارهای هوش مصنوعی", level: "توانایی کاربردی" }],
  },
  en: {
    nav: "Team services",
    index: "D —",
    eyebrow: "Software development & engineering",
    title: "Digital solutions, from idea to delivery.",
    intro: "Our team can help with website development, practical software tools, and simplifying business workflows.",
    groups: [
      { number: "01", title: "Website development", description: "Building web experiences tailored to business needs.", items: ["Design and implementation of web pages with HTML & CSS", "WordPress website development and management", "Interfaces and pages implemented with Next.js"] },
      { number: "02", title: "Programming & automation", description: "Turning defined needs and repetitive tasks into useful tools.", items: ["Custom scripts and tools developed with Python", "Software features and logic implemented with C#", "Workflow improvements using AI tools"] },
      { number: "03", title: "Software solutions", description: "Assessing a problem and choosing a suitable technical path.", items: ["Requirements analysis and solution feasibility", "Simplifying processes and connecting work tools", "Incremental improvement of digital products"] },
    ],
    skillsTitle: "Software engineering skills",
    skills: [{ name: "Python", level: "Advanced" }, { name: "HTML & CSS", level: "Advanced" }, { name: "WordPress", level: "Advanced" }, { name: "C#", level: "Intermediate" }, { name: "Next.js", level: "Beginner" }, { name: "AI tools", level: "Practical proficiency" }],
  },
} as const;
