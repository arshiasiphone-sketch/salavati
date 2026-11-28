import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { buildConfig } from "payload";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { postgresAdapter, type MigrateUpArgs } from "@payloadcms/db-postgres";
import { pushDevSchema } from "@payloadcms/drizzle";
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

// The project had no migration history when its first persistent CMS database
// was connected. Bootstrap the empty Postgres schema once through Payload's
// schema synchronizer, then let Payload record this migration as applied.
const initialBlogSchemaMigration = {
  name: "20261128_initial_blog_schema",
  up: async ({ payload }: MigrateUpArgs) => {
    await pushDevSchema(payload.db as unknown as Parameters<typeof pushDevSchema>[0]);
  },
  down: async () => {
    throw new Error("The initial blog schema migration is intentionally irreversible.");
  },
};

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
    ? postgresAdapter({ pool: { connectionString: databaseURL }, prodMigrations: [initialBlogSchemaMigration] })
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
