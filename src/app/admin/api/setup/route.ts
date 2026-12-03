import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { hashPassword, createAdminToken, setAdminSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password || password.length < 8) {
      return NextResponse.json(
        { error: "All fields required. Password min 8 characters." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    // Safety: only allow if zero admins exist
    const { count } = await supabase
      .from("admins")
      .select("*", { count: "exact", head: true });

    if ((count || 0) > 0) {
      return NextResponse.json(
        { error: "Admin already exists. Use login instead." },
        { status: 403 }
      );
    }

    const password_hash = await hashPassword(password);

    const { data: admin, error } = await supabase
      .from("admins")
      .insert({
        name,
        email: email.toLowerCase().trim(),
        password_hash,
        role: "super_admin",
      })
      .select()
      .single();

    if (error || !admin) {
      return NextResponse.json(
        { error: error?.message || "Failed to create admin" },
        { status: 500 }
      );
    }

    const token = await createAdminToken({
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    await setAdminSession(token);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
