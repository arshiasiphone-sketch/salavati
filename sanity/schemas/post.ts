import { defineField, defineType } from "sanity";

const slugifyPersian = (value: string) => value.toLowerCase().trim().replace(/[\u200c\s]+/g, "-").replace(/[^\p{L}\p{N}-]+/gu, "").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 96);

export const post = defineType({
  name: "post",
  title: "مقاله",
  type: "document",
  groups: [
    { name: "content", title: "محتوا", default: true },
    { name: "taxonomy", title: "دسته و برچسب" },
    { name: "seo", title: "تنظیمات SEO" },
    { name: "publish", title: "انتشار" },
  ],
  fields: [
    defineField({ name: "title", title: "عنوان مقاله", type: "string", group: "content", validation: (r) => r.required().min(8).max(110) }),
    defineField({ name: "slug", title: "Slug (قابل ویرایش)", type: "slug", group: "content", options: { source: "title", slugify: slugifyPersian, maxLength: 96, isUnique: (value, context) => context.defaultIsUnique(value, context) }, validation: (r) => r.required() }),
    defineField({ name: "excerpt", title: "خلاصه مقاله", type: "text", rows: 3, group: "content", validation: (r) => r.required().min(40).max(240) }),
    defineField({ name: "coverImage", title: "تصویر شاخص", type: "image", group: "content", options: { hotspot: true }, validation: (r) => r.required(), fields: [{ name: "alt", title: "متن جایگزین تصویر (Alt)", type: "string", validation: (r) => r.required().max(180) }] }),
    defineField({
      name: "body", title: "متن مقاله", type: "array", group: "content",
      of: [
        {
          type: "block",
          styles: [
            { title: "متن", value: "normal" }, { title: "عنوان ۲", value: "h2" },
            { title: "عنوان ۳", value: "h3" }, { title: "عنوان ۴", value: "h4" },
            { title: "نقل‌قول", value: "blockquote" },
          ],
          marks: {
            decorators: [{ title: "Bold", value: "strong" }, { title: "Italic", value: "em" }, { title: "Underline", value: "underline" }],
            annotations: [{
              name: "link", type: "object", title: "پیوند",
              fields: [
                { name: "href", type: "url", title: "آدرس", validation: (r) => r.required().uri({ scheme: ["http", "https", "mailto"] }) },
                { name: "blank", type: "boolean", title: "بازکردن در تب جدید", initialValue: false },
              ],
            }],
          },
        },
        {
          type: "image", options: { hotspot: true },
          fields: [
            { name: "alt", title: "متن جایگزین", type: "string", validation: (r) => r.required() },
            { name: "caption", title: "شرح تصویر", type: "string" },
          ],
        },
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({ name: "author", title: "نویسنده", type: "reference", to: [{ type: "author" }], group: "taxonomy", validation: (r) => r.required() }),
    defineField({ name: "categories", title: "دسته‌بندی‌ها", type: "array", of: [{ type: "reference", to: [{ type: "category" }] }], group: "taxonomy", validation: (r) => r.required().min(1).max(3) }),
    defineField({ name: "tags", title: "برچسب‌ها", type: "array", of: [{ type: "reference", to: [{ type: "tag" }] }], group: "taxonomy", validation: (r) => r.max(8) }),
    defineField({ name: "seoTitle", title: "Meta Title (حداکثر ۶۰ کاراکتر)", type: "string", group: "seo", validation: (r) => r.max(60) }),
    defineField({ name: "seoDescription", title: "Meta Description (حداکثر ۱۶۰ کاراکتر)", type: "text", rows: 2, group: "seo", validation: (r) => r.max(160) }),
    defineField({ name: "canonicalUrl", title: "Canonical سفارشی (اختیاری؛ فقط آدرس canonical معتبر همین سایت)", type: "url", group: "seo", validation: (r) => r.uri({ scheme: ["http", "https"] }).custom((value) => { if (!value) return true; const origin = process.env.NEXT_PUBLIC_SITE_URL; if (!origin) return "ابتدا دامنه اصلی سایت را در environment تنظیم کنید."; try { return new URL(value).origin === new URL(origin).origin || "Canonical باید روی دامنه اصلی همین سایت باشد."; } catch { return "آدرس canonical معتبر نیست."; } }) }),
    defineField({ name: "noIndex", title: "عدم ایندکس (noindex)", type: "boolean", initialValue: false, group: "seo" }),
    defineField({ name: "publishedAt", title: "تاریخ انتشار / زمان‌بندی", type: "datetime", group: "publish", validation: (r) => r.required() }),
    defineField({ name: "updatedAt", title: "آخرین بروزرسانی", type: "datetime", group: "publish" }),
    defineField({ name: "featured", title: "مقاله منتخب", type: "boolean", initialValue: false, group: "publish" }),
  ],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "coverImage" } },
  orderings: [{ title: "تاریخ انتشار (جدیدترین)", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
});
