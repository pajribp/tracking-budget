import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function middleware(request: Request) {
  const session = await auth();
  const pathname = request.url;

  // Public routes
  const isLoginPage = pathname.includes("/login");
  const isRegisterPage = pathname.includes("/register");
  const isApiAuthRoute = pathname.includes("/api/auth");

  // Allow auth-related routes
  if (isApiAuthRoute) {
    return NextResponse.next();
  }

  // Redirect to login if not authenticated
  if (!session && !isLoginPage && !isRegisterPage) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect to dashboard if already logged in
  if (session && (isLoginPage || isRegisterPage)) {
    const dashboardUrl = new URL("/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/transactions/:path*", "/pockets/:path*", "/debts/:path*", "/categories/:path*", "/login", "/register"],
};
