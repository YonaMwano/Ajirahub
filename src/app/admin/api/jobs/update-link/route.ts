import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id } = body;
  if (!id) {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }

  const patch: Record<string, any> = {};

  if (typeof body.original_url === "string") {
    const url = body.original_url.trim();
    if (url && !url.startsWith("http") && !url.startsWith("mailto:")) {
      return NextResponse.json(
        { error: "Link must start with http://, https:// or mailto:" },
        { status: 400 }
      );
    }
    patch.original_url = url;
  }

  if (typeof body.application_address === "string") {
    patch.application_address = body.application_address.trim() || null;
  }

  if (typeof body.application_email === "string") {
    const email = body.application_email.trim();
    patch.application_email = email || null;
  }

  if (body.deadline !== undefined) {
    if (body.deadline === null || body.deadline === "") {
      patch.deadline = null;
    } else {
      const d = String(body.deadline).slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) {
        return NextResponse.json(
          { error: "Deadline must be YYYY-MM-DD" },
          { status: 400 }
        );
      }
      patch.deadline = d;
    }
  }

  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { error } = await supabase.from("jobs").update(patch).eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, ...patch });
}
