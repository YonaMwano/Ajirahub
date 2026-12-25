import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

function jwtSecret(): Uint8Array | null {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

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

  const secret = jwtSecret();
  if (!secret) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  try {
    await jwtVerify(token, secret);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
