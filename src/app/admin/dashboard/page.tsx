import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { redirect } from "next/navigation";
import { and, desc, eq, count, gt, isNull } from "drizzle-orm";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import LinearProgress from "@mui/material/LinearProgress";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { MotionReveal } from "@/components/motion-reveal";
import LinkBehavior from "@/components/link-behavior";
import { requireAdmin } from "@/lib/auth";
import { db, databaseConfigured } from "@/lib/db";
import { leads, followUps } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

const metrics = [
  { label: "Total enquiries", icon: "inbox", href: "/admin/leads", tone: "blue" },
  { label: "New", icon: "forum", href: "/admin/leads?status=new", tone: "amber" },
  { label: "Contacted", icon: "supervisor", href: "/admin/leads?status=contacted", tone: "teal" },
  { label: "Converted", icon: "check", href: "/admin/leads?status=converted", tone: "green" },
  { label: "Upcoming follow-ups", icon: "schedule", href: "/admin/leads?followUp=upcoming", tone: "violet" },
 ] as const;
export default async function Dashboard() {
  const admin = await requireAdmin();
  if (!admin.ok) {
    if (admin.reason === "unauthenticated") redirect("/admin/login");
    return <main className="admin-main"><h1>Access restricted</h1><p>This administrator account is not on the configured allowlist.</p></main>;
  }

  let total = 0, fresh = 0, contacted = 0, converted = 0, pending = 0;
  let recent: typeof leads.$inferSelect[] = [];
  let serviceCounts: { service: string; n: number }[] = [];
  if (db) {
    const [totalResult] = await db.select({ n: count() }).from(leads);
    const [newResult] = await db.select({ n: count() }).from(leads).where(eq(leads.status, "new"));
    const [contactedResult] = await db.select({ n: count() }).from(leads).where(eq(leads.status, "contacted"));
    const [convertedResult] = await db.select({ n: count() }).from(leads).where(eq(leads.status, "converted"));
    const [followUpResult] = await db.select({ n: count() }).from(followUps).where(and(gt(followUps.dueAt, new Date()), isNull(followUps.completedAt)));
    serviceCounts = await db.select({ service: leads.service, n: count() }).from(leads).groupBy(leads.service);
    total = totalResult.n; fresh = newResult.n; contacted = contactedResult.n; converted = convertedResult.n; pending = followUpResult.n;
    recent = await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(6);
  }

  const values = [total, fresh, contacted, converted, pending];
  const maxServiceCount = Math.max(1, ...serviceCounts.map((row) => Number(row.n)));

  return <main className="admin-main">
    <div className="admin-page-heading-row"><div><span className="eyebrow">Dhruv Finserve | Admin</span><Typography component="h1" variant="h4" className="admin-page-title">Overview</Typography><Typography component="p" variant="body2" className="admin-page-lede">A clear view of your incoming enquiries.</Typography></div><Button component={LinkBehavior} href="/admin/leads" variant="contained" color="primary" endIcon={<MaterialIcon name="arrowNext"/>}>View enquiries</Button></div>
    {!databaseConfigured && <div className="notice notice-warning" role="status">Database not configured. Add DATABASE_URL and run migrations to activate lead management.</div>}
    <section className="admin-metrics" aria-label="Enquiry metrics">{metrics.map(({ label, icon, href, tone }, index) => <MotionReveal key={label} delay={index * 0.055}><Link href={href} className="metric-link" aria-label={`View ${label.toLowerCase()}`}><Card variant="outlined" className={`metric-card metric-${tone}`}><CardContent><span className="metric-label"><MaterialIcon name={icon} fontSize="small"/>{label}<MaterialIcon name="arrowNext" fontSize="small" className="metric-arrow"/></span><Typography component="strong" variant="h3" className="metric-value">{values[index]}</Typography></CardContent></Card></Link></MotionReveal>)}</section>
    <div className="dashboard-grid">
      <Card variant="outlined" className="admin-card"><CardContent><Typography component="h2" variant="h6" className="dashboard-card-title">Enquiries by service</Typography>{serviceCounts.length ? <div className="service-count-list">{serviceCounts.map((row) => <div className="service-count-row" key={row.service}><div className="service-count-main"><span>{row.service.replaceAll("_", " ")}</span><LinearProgress variant="determinate" value={Number(row.n) / maxServiceCount * 100}/></div><strong>{row.n}</strong></div>)}</div> : <div className="empty-state"><p>Service totals will appear as enquiries arrive.</p></div>}</CardContent></Card>
      <Card variant="outlined" className="admin-card"><CardContent><div className="dashboard-card-title"><Typography component="h2" variant="h6">Recent enquiries</Typography><Button component={LinkBehavior} href="/admin/leads" variant="text" endIcon={<MaterialIcon name="arrowNext" fontSize="small"/>}>All enquiries</Button></div>{recent.length ? <TableContainer><Table size="small" aria-label="Recent enquiries"><TableHead><TableRow><TableCell>Customer</TableCell><TableCell>Service</TableCell><TableCell>Received</TableCell><TableCell>Status</TableCell></TableRow></TableHead><TableBody>{recent.map((lead) => <TableRow key={lead.id}><TableCell><Link className="table-primary-link" href={`/admin/leads/${lead.id}`}>{lead.name}</Link><div className="table-secondary">{lead.reference}</div></TableCell><TableCell>{lead.service.replaceAll("_", " ")}</TableCell><TableCell>{lead.createdAt.toLocaleDateString("en-IN")}</TableCell><TableCell><Chip size="small" label={lead.status.replaceAll("_", " ")} color={lead.status === "converted" ? "success" : "default"} className={`status-chip status-${lead.status}`}/></TableCell></TableRow>)}</TableBody></Table></TableContainer> : <div className="empty-state"><Typography component="h3" variant="h6">No enquiries yet</Typography><p>New website enquiries will appear here after the database is connected.</p></div>}</CardContent></Card>
    </div>
  </main>;
}
