import {NextRequest,NextResponse} from "next/server";
import {eq} from "drizzle-orm";
import {z} from "zod";
import {requireAdmin} from "@/lib/auth";
import {db,databaseConfigured} from "@/lib/db";
import {leads,leadActivities,followUps} from "@/lib/db/schema";

const schema=z.object({status:z.enum(["new","contacted","consultation_scheduled","proposal_application","converted","not_interested","closed"]),note:z.string().trim().max(2000).optional()});
const followUpSchema=z.object({dueAt:z.string().datetime(),note:z.string().trim().max(500).optional()});

function originAllowed(req:NextRequest){const origin=req.headers.get("origin");if(!origin)return false;try{return new URL(origin).host===req.nextUrl.host}catch{return false}}

export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 if(!originAllowed(req))return NextResponse.json({error:"Invalid request origin."},{status:403});
 const admin=await requireAdmin();if(!admin.ok)return NextResponse.json({error:admin.reason},{status:403});if(!databaseConfigured||!db)return NextResponse.json({error:"Database is not configured."},{status:503});
 const {id}=await params;const parsed=schema.safeParse(await req.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid update."},{status:400});
 const [existing]=await db.select().from(leads).where(eq(leads.id,id)).limit(1);if(!existing)return NextResponse.json({error:"Lead not found."},{status:404});
 await db.update(leads).set({status:parsed.data.status,updatedAt:new Date()}).where(eq(leads.id,id));
 await db.insert(leadActivities).values({leadId:id,actor:admin.email,kind:"updated",detail:`Status changed to ${parsed.data.status.replaceAll("_"," ")}.`});
 if(parsed.data.note)await db.insert(leadActivities).values({leadId:id,actor:admin.email,kind:"note",detail:parsed.data.note});return NextResponse.json({ok:true});
}

export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 if(!originAllowed(req))return NextResponse.json({error:"Invalid request origin."},{status:403});
 const admin=await requireAdmin();if(!admin.ok)return NextResponse.json({error:admin.reason},{status:403});if(!databaseConfigured||!db)return NextResponse.json({error:"Database is not configured."},{status:503});
 const {id}=await params;const parsed=followUpSchema.safeParse(await req.json().catch(()=>null));if(!parsed.success||new Date(parsed.data?.dueAt||0)<=new Date())return NextResponse.json({error:"Choose a valid future follow-up time."},{status:400});
 const [lead]=await db.select({id:leads.id}).from(leads).where(eq(leads.id,id)).limit(1);if(!lead)return NextResponse.json({error:"Lead not found."},{status:404});
 const dueAt=new Date(parsed.data.dueAt);await db.insert(followUps).values({leadId:id,dueAt,note:parsed.data.note||null});await db.insert(leadActivities).values({leadId:id,actor:admin.email,kind:"follow_up",detail:`Follow-up scheduled for ${dueAt.toLocaleString("en-IN")}${parsed.data.note?`: ${parsed.data.note}`:""}.`});return NextResponse.json({ok:true},{status:201});
}

