import { defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "نویسنده",
  type: "document",
  fields: [
    defineField({ name: "name", title: "نام نویسنده", type: "string", validation: (r) => r.required().max(100) }),
    defineField({ name: "slug", title: "شناسه URL", type: "slug", options: { source: "name", isUnique: (value, context) => context.defaultIsUnique(value, context) }, validation: (r) => r.required() }),
    defineField({ name: "bio", title: "معرفی کوتاه", type: "text", rows: 3, validation: (r) => r.max(300) }),
    defineField({ name: "image", title: "تصویر نویسنده", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "متن جایگزین", type: "string" }] }),
  ],
  preview: { select: { title: "name", media: "image" } },
});
