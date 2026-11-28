import type { CollectionConfig } from "payload";
import { FixedToolbarFeature, lexicalEditor } from "@payloadcms/richtext-lexical";

const persianToLatin: Record<string, string> = {
  "ا": "a", "آ": "aa", "ب": "b", "پ": "p", "ت": "t", "ث": "s", "ج": "j", "چ": "ch",
  "ح": "h", "خ": "kh", "د": "d", "ذ": "z", "ر": "r", "ز": "z", "ژ": "zh", "س": "s",
  "ش": "sh", "ص": "s", "ض": "z", "ط": "t", "ظ": "z", "ع": "a", "غ": "gh", "ف": "f",
  "ق": "gh", "ک": "k", "گ": "g", "ل": "l", "م": "m", "ن": "n", "و": "v", "ه": "h", "ی": "y",
  "ئ": "y", "ء": "", "ة": "h",
};

const createSlug = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهیئءة]/g, (char) => persianToLatin[char] ?? char)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
    .replace(/-+$/g, "");

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "مقاله", plural: "مقاله‌ها" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "_status", "publishedAt", "updatedAt"],
    group: "مدیریت محتوا",
    description: "مقاله‌های بلاگ را بنویسید، بهینه کنید و برای انتشار آماده کنید.",
  },
  access: {
    read: ({ req }) => req.user ? true : { _status: { equals: "published" } },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  versions: { drafts: { autosave: { interval: 1000 }, schedulePublish: true }, maxPerDoc: 25 },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "ویرایش مقاله",
          admin: { description: "محتوای اصلی مقاله را بنویسید و ساختار آن را تنظیم کنید." },
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "title",
                  type: "text",
                  label: "عنوان مقاله",
                  required: true,
                  minLength: 8,
                  maxLength: 110,
                  admin: {
                    width: "70%",
                    description: "عنوان روشن و جذاب؛ ترجیحاً کوتاه و دقیق (حداکثر ۱۱۰ کاراکتر).",
                  },
                },
                {
                  name: "slug",
                  type: "text",
                  label: "آدرس مقاله (Slug)",
                  required: true,
                  unique: true,
                  index: true,
                  hooks: {
                    beforeValidate: [({ value, siblingData }) => {
                      if (typeof value === "string" && value.trim()) return createSlug(value);
                      if (typeof siblingData?.title === "string") return createSlug(siblingData.title);
                      return value;
                    }],
                  },
                  admin: {
                    width: "30%",
                    description: "اگر خالی باشد، از عنوان مقاله ساخته می‌شود. قابل ویرایش است.",
                  },
                },
              ],
            },
            {
              name: "excerpt",
              type: "textarea",
              label: "خلاصه مقاله",
              required: true,
              maxLength: 240,
              admin: {
                description: "خلاصه‌ای برای کارت مقاله و معرفی در صفحه بلاگ (حداکثر ۲۴۰ کاراکتر).",
                style: { minHeight: "100px" },
              },
            },
            {
              type: "row",
              fields: [
                {
                  name: "coverImage",
                  type: "upload",
                  label: "تصویر شاخص مقاله",
                  relationTo: "media",
                  admin: { width: "65%", description: "تصویر اصلی کارت و سربرگ مقاله." },
                },
                {
                  name: "author",
                  type: "text",
                  label: "نام نویسنده",
                  defaultValue: "Salavati",
                  admin: { width: "35%", description: "نامی که در صفحه مقاله نمایش داده می‌شود." },
                },
              ],
            },
            {
              name: "body",
              type: "richText",
              label: "متن مقاله",
              required: true,
              editor: lexicalEditor({
                features: ({ defaultFeatures }) => [...defaultFeatures, FixedToolbarFeature()],
                admin: {
                  placeholder: "از اینجا شروع کنید…\n\nیک مقدمه جذاب بنویسید، سپس با تیترها و پاراگراف‌های کوتاه مقاله را ساختاربندی کنید.",
                  hideGutter: true,
                  hideInsertParagraphAtEnd: false,
                },
              }),
              admin: {
                description: "فضای نوشتن حرفه‌ای با نوار ابزار ثابت؛ متن را با تیترها، لینک، فهرست، نقل‌قول و قالب‌بندی غنی کنید.",
                className: "sn-article-body-field",
              },
            },
            {
              type: "row",
              fields: [
                {
                  name: "categories",
                  type: "relationship",
                  label: "دسته‌بندی مقاله",
                  relationTo: "categories",
                  hasMany: true,
                  admin: { width: "50%", description: "دسته‌های مرتبط با موضوع مقاله." },
                },
                {
                  name: "tags",
                  type: "relationship",
                  label: "برچسب‌ها",
                  relationTo: "tags",
                  hasMany: true,
                  admin: { width: "50%", description: "کلیدواژه‌های جزئی‌تر برای جست‌وجو و کشف محتوا." },
                },
              ],
            },
          ],
        },
        {
          label: "انتشار و تنظیمات",
          admin: { description: "زمان انتشار، وضعیت مقاله و تنظیمات نمایش آن را مدیریت کنید." },
          fields: [
            {
              name: "publishedAt",
              type: "date",
              label: "تاریخ و ساعت انتشار",
              admin: {
                description: "برای زمان‌بندی انتشار، تاریخ و ساعت آینده را انتخاب کنید.",
                date: { pickerAppearance: "dayAndTime" },
                width: "50%",
              },
            },
            {
              name: "featured",
              type: "checkbox",
              label: "مقاله منتخب",
              defaultValue: false,
              admin: { description: "برای نمایش مقاله در بخش‌های برجسته سایت فعال کنید." },
            },
          ],
        },
        {
          label: "بهینه‌سازی SEO",
          admin: { description: "اطلاعاتی که موتورهای جست‌وجو برای نمایش مقاله استفاده می‌کنند." },
          fields: [
            {
              name: "seoTitle",
              type: "text",
              label: "عنوان SEO",
                  required: true,
                  minLength: 10,
              maxLength: 60,
              admin: {
                    description: "الزامی برای انتشار: عنوان دقیق شامل عبارت کلیدی اصلی، ترجیحاً ۵۰ تا ۶۰ کاراکتر.",
                width: "70%",
              },
            },
            {
              name: "seoDescription",
              type: "textarea",
              label: "توضیحات SEO",
                  required: true,
                  minLength: 50,
              maxLength: 160,
              admin: {
                    description: "الزامی برای انتشار: خلاصه روشن، شامل موضوع و ارزش مقاله، حدود ۱۲۰ تا ۱۶۰ کاراکتر.",
                style: { minHeight: "90px" },
              },
            },
            {
              type: "row",
              fields: [
                {
                  name: "canonicalUrl",
                  type: "text",
                  label: "آدرس Canonical",
                  admin: { width: "70%", description: "در صورت وجود نسخه اصلی دیگر از مقاله، آدرس آن را وارد کنید." },
                },
                {
                  name: "noIndex",
                  type: "checkbox",
                  label: "عدم ایندکس (noindex)",
                  defaultValue: false,
                  admin: { width: "30%", description: "مانع ایندکس شدن صفحه در موتورهای جست‌وجو می‌شود." },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
