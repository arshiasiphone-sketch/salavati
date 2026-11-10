import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "دسته‌بندی",
  type: "document",
  fields: [
    defineField({ name: "title", title: "عنوان", type: "string", validation: (r) => r.required().max(80) }),
    defineField({ name: "slug", title: "شناسه URL", type: "slug", options: { source: "title", maxLength: 96, isUnique: (value, context) => context.defaultIsUnique(value, context) }, validation: (r) => r.required() }),
    defineField({ name: "description", title: "توضیحات دسته", type: "text", rows: 3 }),
    defineField({ name: "seoTitle", title: "عنوان SEO", type: "string", validation: (r) => r.max(60) }),
    defineField({ name: "seoDescription", title: "توضیحات SEO", type: "text", rows: 2, validation: (r) => r.max(160) }),
  ],
  preview: { select: { title: "title" } },
});
