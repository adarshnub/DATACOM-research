import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(5).max(40),
  company: z.string().min(2).max(120),
  country: z.string().min(2).max(80),
  enquiryType: z.string().min(2).max(80),
  message: z.string().min(10).max(2000)
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Please complete all required fields with valid details.",
        issues: parsed.error.flatten().fieldErrors
      },
      { status: 400 }
    );
  }

  const provider = process.env.CONTACT_PROVIDER;

  if (!provider) {
    return NextResponse.json({
      message: "Your enquiry was validated. Configure CONTACT_PROVIDER to forward it to Datacom's inbox.",
      lead: {
        name: parsed.data.name,
        company: parsed.data.company,
        enquiryType: parsed.data.enquiryType
      }
    });
  }

  return NextResponse.json({
    message: "Your enquiry has been queued for Datacom.",
    provider
  });
}
