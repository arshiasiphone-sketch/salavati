import config from "@payload-config";
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST, REST_PUT } from "@payloadcms/next/routes";
import { NextResponse } from "next/server";
import { hasPostgresDatabase } from "@/lib/database";

const databaseUnavailable = () => process.env.VERCEL === "1" && !hasPostgresDatabase;
const unavailable = () => NextResponse.json({ error: "CMS database is not configured" }, { status: 503 });

const get = REST_GET(config);
const post = REST_POST(config);
const del = REST_DELETE(config);
const patch = REST_PATCH(config);
const put = REST_PUT(config);
const options = REST_OPTIONS(config);

export const GET = databaseUnavailable() ? unavailable : get;
export const POST = databaseUnavailable() ? unavailable : post;
export const DELETE = databaseUnavailable() ? unavailable : del;
export const PATCH = databaseUnavailable() ? unavailable : patch;
export const PUT = databaseUnavailable() ? unavailable : put;
export const OPTIONS = databaseUnavailable() ? unavailable : options;
