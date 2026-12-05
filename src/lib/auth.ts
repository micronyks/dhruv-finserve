import { auth } from "@/auth";
import { config } from "./config";

export async function requireAdmin() {
  if (!config.authConfigured) return { ok: false as const, reason: "unconfigured" as const };
  const session = await auth();
  const email = session?.user?.email?.trim().toLowerCase();
  if (!email) return { ok: false as const, reason: "unauthenticated" as const };
  if (!config.adminEmails.includes(email)) return { ok: false as const, reason: "forbidden" as const };
  return { ok: true as const, email };
}
