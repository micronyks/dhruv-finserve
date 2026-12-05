import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
export const databaseConfigured = Boolean(url);
const client = url ? neon(url) : null;
// Neon HTTP uses fetch requests, which work naturally in Cloudflare Workers
// and avoid holding a PostgreSQL TCP connection in the Worker global scope.
export const db = client ? drizzleNeon({ client, schema }) : null;
