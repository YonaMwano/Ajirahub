import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "ajirahub-super-secret-change-me-in-production-32chars"
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only care about /admin routes
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Public admin routes (no auth required)
  const publicAdminRoutes = [
    "/admin/login",
    "/admin/setup",
  ];

  const isPublicAdminRoute =
    publicAdminRoutes.includes(pathname) ||
    pathname.startsWith("/admin/api/login") ||
    pathname.startsWith("/admin/api/setup");

  if (isPublicAdminRoute) {
    return NextResponse.next();
  }

  // Everything else under /admin requires a valid token
  const token = request.cookies.get("ajirahub_admin_token")?.value;

  if (!token) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  try {
    await jwtVerify(token, JWT_SECRET);
    return NextResponse.next();
  } catch {
    // Invalid / expired token → force login
    const loginUrl = new URL("/admin/login", request.url);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete("ajirahub_admin_token");
    return response;
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
