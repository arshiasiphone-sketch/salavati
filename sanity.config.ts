"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { buildTheme } from "@sanity/themer";
import { schemaTypes } from "./sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "missing-project-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const theme = buildTheme({
  dark: { accent: "#C5A46D", text: "#B9B8B3", background: "#090A0C", contrast: 92 },
  light: { accent: "#8B6B37", text: "#34332F", background: "#F6F4EF", contrast: 92 },
});

export default defineConfig({
  name: "strategic-noir-blog",
  title: "Strategic Noir | مدیریت بلاگ",
  projectId,
  dataset,
  basePath: "/studio",
  theme,
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
});
