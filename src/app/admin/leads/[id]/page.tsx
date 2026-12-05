import { notFound, redirect } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { desc, eq } from "drizzle-orm";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import LinkBehavior from "@/components/link-behavior";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { leads, leadActivities, followUps } from "@/lib/db/schema";
import { LeadUpdateForm } from "@/components/lead-update-form";
import { FollowUpForm } from "@/components/follow-up-form";
import { LeadDetailTabs } from "@/components/lead-detail-tabs";

export default async function LeadDetail({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin.ok) {
    if (admin.reason === "unauthenticated") redirect("/admin/login");
    return <main className="admin-main">Access restricted</main>;
  }
  const { id } = await params;
  if (!db) return <main className="admin-main"><h1 className="admin-page-title">Database unavailable</h1><p className="admin-page-lede">Database is not configured.</p></main>;
  const [lead] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  if (!lead) notFound();
  const activity = await db.select().from(leadActivities).where(eq(leadActivities.leadId, id)).orderBy(desc(leadActivities.createdAt));
  const next = await db.select().from(followUps).where(eq(followUps.leadId, id)).orderBy(desc(followUps.dueAt)).limit(1);

  return <main className="admin-main">
    <Button component={LinkBehavior} href="/admin/leads" variant="text" color="primary" startIcon={<MaterialIcon name="arrowBack"/>} className="back-link">All enquiries</Button>
    <div className="lead-detail-heading"><div><span className="eyebrow">Enquiry {lead.reference}</span><Typography component="h1" variant="h4" className="admin-page-title">{lead.name}</Typography><Typography component="p" variant="body2" className="admin-page-lede">Received {lead.createdAt.toLocaleString("en-IN")}</Typography></div><Chip className={`status-chip status-${lead.status}`} label={lead.status.replaceAll("_", " ")} color={lead.status === "converted" ? "success" : "default"}/></div>
    <LeadDetailTabs
      enquiry={<div className="lead-tab-content">
        <section className="admin-card"><h2 className="admin-section-title">Contact details</h2><p className="admin-info-line"><MaterialIcon name="phone" fontSize="small"/><a href={`tel:${lead.phone}`}>{lead.phone}</a></p><p className="admin-info-line"><MaterialIcon name="email" fontSize="small"/><a href={`mailto:${lead.email}`}>{lead.email}</a></p><p className="admin-info-line">Preferred contact: {lead.preferredContact}</p></section>
        <section className="admin-card"><h2 className="admin-section-title">Original enquiry</h2><p>Interested in <strong>{lead.service.replaceAll("_", " ")}</strong></p><p className="lead-message">{lead.message}</p></section>
        <section className="admin-card"><h2 className="admin-section-title">Update enquiry</h2><LeadUpdateForm id={id} status={lead.status}/></section>
      </div>}
      followUp={<div className="lead-tab-content"><section className="admin-card"><h2 className="admin-section-title">Follow-up</h2><p className="muted">{next.length ? `Scheduled: ${next[0].dueAt.toLocaleString("en-IN")}` : "No follow-up scheduled."}</p><FollowUpForm id={id}/></section></div>}
      activity={<div className="lead-tab-content"><section className="admin-card"><h2 className="admin-section-title">Activity history</h2>{activity.length ? activity.map((item) => <div className="admin-history-item" key={item.id}><b>{item.kind.replaceAll("_", " ")}</b><div>{item.detail}</div><small className="muted">{item.actor} | {item.createdAt.toLocaleString("en-IN")}</small></div>) : <p className="muted">No activity yet.</p>}</section></div>}
    />
  </main>;
}
