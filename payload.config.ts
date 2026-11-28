import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { buildConfig } from "payload";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { fa } from "@payloadcms/translations/languages/fa";
import { Users } from "./src/payload/collections/Users";
import { Posts } from "./src/payload/collections/Posts";
import { Categories } from "./src/payload/collections/Categories";
import { Tags } from "./src/payload/collections/Tags";
import { Media } from "./src/payload/collections/Media";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
// Neon Marketplace variables are namespaced by the integration as STDATA_*.
// Keep DATABASE_URL as the preferred local/standard deployment override.
const databaseURL = process.env.DATABASE_URL || process.env.STDATA_DATABASE_URL;

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " — پنل مدیریت سالواتی" },
    components: {
      graphics: { Logo: "./admin/Logo#Logo" },
      beforeLogin: ["./admin/Welcome#Welcome"],
      views: {
        dashboard: { Component: "./admin/Dashboard#default" },
      },
    },
    importMap: {
      baseDir: path.resolve(dirname, "./src/app/(payload)"),
    },
  },
  collections: [Users, Posts, Categories, Tags, Media],
  editor: lexicalEditor(),
  i18n: {
    supportedLanguages: { fa },
    fallbackLanguage: "fa",
  },
  secret: process.env.PAYLOAD_SECRET || "",
  db: databaseURL?.startsWith("postgres")
    ? postgresAdapter({ pool: { connectionString: databaseURL } })
    : sqliteAdapter({
        client: { url: databaseURL || `file:${path.resolve(dirname, "./data/content.sqlite")}` },
        push: true,
      }),
  plugins: process.env.BLOB_READ_WRITE_TOKEN
    ? [vercelBlobStorage({ collections: { media: true }, token: process.env.BLOB_READ_WRITE_TOKEN, clientUploads: true })]
    : [],
  typescript: { outputFile: path.resolve(dirname, "./src/payload-types.ts") },
  sharp,
});
