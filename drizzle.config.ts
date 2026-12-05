import { defineConfig } from "drizzle-kit";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

export default defineConfig({ schema: "./src/lib/db/schema.ts", out: "./db/migrations", dialect: "postgresql", dbCredentials: { url: process.env.DATABASE_URL || "postgres://placeholder:placeholder@localhost:5432/dhruv" } });
