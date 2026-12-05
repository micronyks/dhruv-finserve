import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { redirect } from "next/navigation";
import { and, desc, eq, gt, ilike, inArray, isNull, or } from "drizzle-orm";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import InputAdornment from "@mui/material/InputAdornment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { MotionReveal } from "@/components/motion-reveal";
import LinkBehavior from "@/components/link-behavior";
import { requireAdmin } from "@/lib/auth";
import { db, databaseConfigured } from "@/lib/db";
import { followUps, leads } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; followUp?: string }> }) {
  const admin = await requireAdmin();
  if (!admin.ok) {
    if (admin.reason === "unauthenticated") redirect("/admin/login");
    return <main className="admin-main">Access restricted</main>;
  }

  const { q = "", status: statusParam, followUp } = await searchParams;
  const status = leads.status.enumValues.includes(statusParam as typeof leads.status.enumValues[number]) ? statusParam as typeof leads.status.enumValues[number] : undefined;
  const upcomingOnly = followUp === "upcoming";
  let rows: typeof leads.$inferSelect[] = [];
  if (db) {
    const conditions = [];
    if (q) conditions.push(or(ilike(leads.name, `%${q}%`), ilike(leads.email, `%${q}%`), ilike(leads.phone, `%${q}%`), ilike(leads.reference, `%${q}%`))!);
    if (status) conditions.push(eq(leads.status, status));
    let followUpLeadIds: string[] | null = null;
    if (upcomingOnly) {
      const upcoming = await db.selectDistinct({ leadId: followUps.leadId }).from(followUps).where(and(gt(followUps.dueAt, new Date()), isNull(followUps.completedAt)));
      followUpLeadIds = upcoming.map(({ leadId }) => leadId);
      if (followUpLeadIds.length) conditions.push(inArray(leads.id, followUpLeadIds));
    }
    if (followUpLeadIds === null || followUpLeadIds.length) {
      rows = await db.select().from(leads).where(conditions.length ? and(...conditions) : undefined).orderBy(desc(leads.createdAt)).limit(100);
    }
  }
  const activeFilters = [status ? status.replaceAll("_", " ") : null, upcomingOnly ? "upcoming follow-ups" : null].filter(Boolean);

  return <main className="admin-main">
    <span className="eyebrow">Lead management</span><Typography component="h1" variant="h4" className="admin-page-title">Enquiries</Typography><Typography component="p" variant="body2" className="admin-page-lede">Review and follow up on customer enquiries.</Typography>
    <form className="admin-toolbar" role="search"><TextField name="q" defaultValue={q} aria-label="Search enquiries" placeholder="Search name, phone, email or reference" size="small" className="search-control" slotProps={{ input: { startAdornment: <InputAdornment position="start"><MaterialIcon name="search" className="MuiSvgIcon-colorAction"/></InputAdornment> } }}/>{status && <input type="hidden" name="status" value={status}/>}{upcomingOnly && <input type="hidden" name="followUp" value="upcoming"/>}<Button type="submit" variant="contained" color="primary" startIcon={<MaterialIcon name="search"/>}>Search</Button></form>
    {activeFilters.length > 0 && <div className="active-lead-filter"><span>Filtered by: <strong>{activeFilters.join(" Â· ")}</strong></span><Button component={LinkBehavior} href="/admin/leads" size="small" variant="text">Clear filter</Button></div>}
    <MotionReveal><Card variant="outlined" className="admin-card admin-table-wrap"><CardContent>{!databaseConfigured ? <Typography>Connect PostgreSQL and run migrations to start managing enquiries.</Typography> : rows.length ? <TableContainer><Table size="medium" aria-label="Customer enquiries"><TableHead><TableRow><TableCell>Customer</TableCell><TableCell>Contact</TableCell><TableCell>Service</TableCell><TableCell>Received</TableCell><TableCell>Status</TableCell></TableRow></TableHead><TableBody>{rows.map((lead) => <TableRow key={lead.id}><TableCell><Link href={`/admin/leads/${lead.id}`} className="table-primary-link">{lead.name}</Link><div className="table-secondary">{lead.reference}</div></TableCell><TableCell><a href={`tel:${lead.phone}`}>{lead.phone}</a><div className="table-secondary">{lead.email}</div></TableCell><TableCell>{lead.service.replaceAll("_", " ")}</TableCell><TableCell>{lead.createdAt.toLocaleDateString("en-IN")}</TableCell><TableCell><Chip size="small" label={lead.status.replaceAll("_", " ")} color={lead.status === "converted" ? "success" : "default"} className={`status-chip status-${lead.status}`}/></TableCell></TableRow>)}</TableBody></Table></TableContainer> : <div className="empty-state"><Typography component="h2" variant="h6">No enquiries found</Typography><p>New form submissions will show here.</p></div>}</CardContent></Card></MotionReveal>
  </main>;
}
