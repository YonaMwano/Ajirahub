import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "ajirahub-super-secret-change-me-in-production-32chars"
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Public admin routes
  if (
    pathname === "/admin" ||
    pathname === "/admin/login" ||
    pathname === "/admin/setup" ||
    pathname.startsWith("/admin/api/login") ||
    pathname.startsWith("/admin/api/setup") ||
    pathname.startsWith("/admin/api/logout")
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get("ajirahub_admin_token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  try {
    await jwtVerify(token, JWT_SECRET);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
