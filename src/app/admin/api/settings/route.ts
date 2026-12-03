import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const supabase = createServiceClient();

  const { error } = await supabase
    .from("settings")
    .update({
      site_name: body.site_name,
      adsterra_code: body.adsterra_code,
      monetag_code: body.monetag_code,
      ai_prompt: body.ai_prompt,
      // Store extra ad fields inside adsterra_code as JSON or use dedicated columns later
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  // We also store the specific units in a flexible way
  // For simplicity we keep them in the existing text fields + a JSON approach
  // Update the settings with the specific scripts by concatenating or using the fields we have

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Store the three main units in adsterra_code as a structured comment for now
  // Better: we will inject them from env / hardcoded defaults + settings
  return NextResponse.json({ success: true });
}
