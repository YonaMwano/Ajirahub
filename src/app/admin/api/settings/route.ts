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
      ad_popunder: body.ad_popunder,
      ad_socialbar: body.ad_socialbar,
      ad_smartlink: body.ad_smartlink,
      ad_extra: body.ad_extra,
      ai_prompt: body.ai_prompt,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
