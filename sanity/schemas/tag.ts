import { defineField, defineType } from "sanity";

export const tag = defineType({
  name: "tag",
  title: "برچسب",
  type: "document",
  fields: [
    defineField({ name: "title", title: "عنوان", type: "string", validation: (r) => r.required().max(50) }),
    defineField({ name: "slug", title: "شناسه URL", type: "slug", options: { source: "title", maxLength: 80, isUnique: (value, context) => context.defaultIsUnique(value, context) }, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "title" } },
});
