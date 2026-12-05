import postgres from "postgres";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());

if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL before seeding the local database.");
  process.exit(1);
}

const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });
try {
  const samples = [
    { ref: "DF-DEMO-001", name: "[DEMO] Sample Lead One", phone: "+910000000001", email: "demo.one@example.com", service: "life_insurance", status: "new" },
    { ref: "DF-DEMO-002", name: "[DEMO] Sample Lead Two", phone: "+910000000002", email: "demo.two@example.com", service: "general_insurance", status: "contacted" },
    { ref: "DF-DEMO-003", name: "[DEMO] Sample Lead Three", phone: "+910000000003", email: "demo.three@example.com", service: "mutual_funds", status: "consultation_scheduled" }
  ];
  for (const item of samples) {
    await sql`insert into leads (reference,name,phone,email,service,preferred_contact,message,consent,source,status,is_demo) values (${item.ref},${item.name},${item.phone},${item.email},${item.service}::service_interest,'email','DEMO DATA — not a real customer enquiry.',true,'demo seed',${item.status}::lead_status,true) on conflict (reference) do nothing`;
  }
  console.log("Clearly labeled demo leads inserted if missing.");
} finally {
  await sql.end();
}
