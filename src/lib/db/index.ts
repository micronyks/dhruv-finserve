import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
export const databaseConfigured = Boolean(url);
const client = url ? postgres(url, { prepare: false, max: 5 }) : null;
export const db = client ? drizzle(client, { schema }) : null;
