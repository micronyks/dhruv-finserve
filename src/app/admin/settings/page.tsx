import { redirect } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { requireAdmin } from "@/lib/auth";
import { config } from "@/lib/config";
import { databaseConfigured } from "@/lib/db";
import { emailConfigured } from "@/lib/email/send";

export const dynamic = "force-dynamic";

export default async function Settings() {
  const admin = await requireAdmin();
  if (!admin.ok) {
    if (admin.reason === "unauthenticated") redirect("/admin/login");
    return <main className="admin-main">Access restricted</main>;
  }
  const items = [
    ["Database", databaseConfigured ? "Connected by environment" : "Not configured", databaseConfigured],
    ["Admin sign-in", "Auth.js Google OAuth with email allowlist", config.authConfigured],
    ["Email notifications", emailConfigured ? "Gmail OAuth configured" : "Not configured  -  enquiries are saved without email delivery", emailConfigured],
    ["WhatsApp click-to-chat", config.whatsapp ? "Configured" : "Not configured", Boolean(config.whatsapp)],
    ["Administrator allowlist", config.adminEmails.length ? `${config.adminEmails.length} email address(es) configured` : "Not configured", config.adminEmails.length > 0],
  ] as const;

  return <main className="admin-main"><span className="eyebrow">Workspace configuration</span><Typography component="h1" variant="h4" className="admin-page-title">Settings</Typography><Typography component="p" variant="body2" className="admin-page-lede">Integration readiness. Configure secrets in the server environment, never in browser code.</Typography>
    <div className="admin-settings-list">{items.map(([label, value, ready]) => <section className="admin-card admin-setting-row" key={label}><b>{label}</b><Chip icon={ready ? <MaterialIcon name="check"/> : <MaterialIcon name="error"/>} label={value} color={ready ? "success" : "default"} variant={ready ? "filled" : "outlined"}/></section>)}</div>
    <p className="settings-note">No WhatsApp automation is enabled. Only click-to-chat is available when a business number is configured.</p>
  </main>;
}
