import type { CollectionConfig } from "payload";

export const Categories: CollectionConfig = {
  slug: "categories",
  labels: { singular: "دسته‌بندی", plural: "دسته‌بندی‌ها" },
  admin: { useAsTitle: "title", group: "مدیریت محتوا" },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "title", type: "text", label: "عنوان دسته‌بندی", required: true },
    { name: "slug", type: "text", label: "Slug", required: true, unique: true },
    { name: "description", type: "textarea", label: "توضیحات" },
    { name: "seoTitle", type: "text", label: "عنوان SEO" },
    { name: "seoDescription", type: "textarea", label: "توضیحات SEO" },
  ],
};
