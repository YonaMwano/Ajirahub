import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, original_url } = await req.json();
  if (!id || typeof original_url !== "string") {
    return NextResponse.json({ error: "id and original_url required" }, { status: 400 });
  }

  const url = original_url.trim();
  if (url && !url.startsWith("http") && !url.startsWith("mailto:")) {
    return NextResponse.json(
      { error: "Link must start with http://, https:// or mailto:" },
      { status: 400 }
    );
  }

  const supabase = createServiceClient();
  const { error } = await supabase
    .from("jobs")
    .update({ original_url: url })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, original_url: url });
}
