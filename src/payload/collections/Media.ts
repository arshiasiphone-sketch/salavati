import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "رسانه", plural: "رسانه‌ها" },
  admin: { useAsTitle: "alt", group: "مدیریت محتوا" },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  upload: { staticDir: "public/media", mimeTypes: ["image/*"], imageSizes: [{ name: "card", width: 900, height: 600, fit: "cover" }] },
  fields: [{ name: "alt", type: "text", label: "متن جایگزین تصویر", required: true }],
};
