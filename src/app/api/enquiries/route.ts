import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { and, eq, gte } from "drizzle-orm";
import { db, databaseConfigured } from "@/lib/db";
import { leads, notificationLogs, leadActivities } from "@/lib/db/schema";
import { EmailDeliveryError, sendLeadNotification, emailConfigured } from "@/lib/email/send";

const schema=z.object({name:z.string().trim().min(2).max(120),phone:z.string().trim().regex(/^(?:\+?91[\s-]?)?[6-9]\d{9}$/),email:z.string().trim().email().max(254),service:z.enum(["mutual_funds","life_insurance","general_insurance","financial_planning","retirement_planning","portfolio_management","loans","other"]),preferredContact:z.enum(["phone","email","whatsapp"]),message:z.string().trim().min(4).max(2000),consent:z.literal("yes"),website:z.string().optional()});
const attempts=new Map<string,{count:number;reset:number}>();
function limited(key:string){const now=Date.now();if(attempts.size>5000){for(const [ip,item] of attempts)if(item.reset<now)attempts.delete(ip)}let v=attempts.get(key);if(!v||v.reset<now){v={count:0,reset:now+15*60_000};attempts.set(key,v)}v.count++;return v.count>5}
export async function POST(request:NextRequest){
 const ip=request.headers.get("x-real-ip")||request.headers.get("cf-connecting-ip")||request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim()||"unknown";
 if(limited(ip))return NextResponse.json({error:"Please wait before submitting another enquiry."},{status:429});
 let body:unknown;try{body=await request.json()}catch{return NextResponse.json({error:"Invalid request."},{status:400})}
 const parsed=schema.safeParse(body);if(!parsed.success)return NextResponse.json({error:"Please check the details and try again."},{status:400});
 if(parsed.data.website)return NextResponse.json({error:"Invalid submission."},{status:400});
 if(!databaseConfigured||!db)return NextResponse.json({error:"Enquiries are temporarily unavailable."},{status:503});
 const data=parsed.data;const phone=data.phone.replace(/[\s-]/g,"");const reference=`DF-${new Date().getFullYear()}-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
 const duplicate=await db.select({reference:leads.reference}).from(leads).where(and(eq(leads.phone,phone),eq(leads.email,data.email.toLowerCase()),gte(leads.createdAt,new Date(Date.now()-120_000)))).limit(1);
 if(duplicate[0])return NextResponse.json({reference:duplicate[0].reference},{status:200});
 let leadId:string;
 try{
  const [lead]=await db.insert(leads).values({reference,name:data.name,phone,email:data.email.toLowerCase(),service:data.service,preferredContact:data.preferredContact,message:data.message,consent:true,source:"website"}).returning({id:leads.id});leadId=lead.id;
  await db.insert(leadActivities).values({leadId,actor:"system",kind:"created",detail:"Enquiry received through the website."});
 }catch{return NextResponse.json({error:"We couldn’t save this enquiry. Please try again."},{status:500})}
 try{
  let status="not_configured";let detail="Email notification provider is not configured.";
  if(emailConfigured){try{await sendLeadNotification({reference,name:data.name,email:data.email,phone,service:data.service,message:data.message});status="sent";detail="Gmail API notification sent."}catch(error){status="failed";const diagnostic=error instanceof EmailDeliveryError?error.message:"email_delivery: unexpected_error";detail=`Gmail API notification failed (${diagnostic}); the enquiry remains saved.`;console.error("[email] notification failed",diagnostic)}}
  await db.insert(notificationLogs).values({leadId,channel:"email",status,detail});
 }catch{/* Notification logging must not hide a successfully stored enquiry. */}
 return NextResponse.json({reference},{status:201});
}
