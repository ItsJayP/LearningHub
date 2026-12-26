import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";

const publicRoutes = ["/", "/sign-in", "/api/quiz/questions", "/api/webhook"];

export default async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  if (publicRoutes.includes(pathname) || pathname.startsWith("/api/auth/")) {
    return NextResponse.next();
  }

  const token = await getToken({ req });

  if (token) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const signInUrl = new URL("/sign-in", req.url);
  signInUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
  return NextResponse.redirect(signInUrl);
}

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
