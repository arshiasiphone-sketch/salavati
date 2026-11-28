import type { CollectionConfig } from "payload";

export const Tags: CollectionConfig = {
  slug: "tags",
  labels: { singular: "برچسب", plural: "برچسب‌ها" },
  admin: { useAsTitle: "title", group: "مدیریت محتوا" },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "title", type: "text", label: "عنوان برچسب", required: true },
    { name: "slug", type: "text", label: "Slug", required: true, unique: true },
  ],
};
