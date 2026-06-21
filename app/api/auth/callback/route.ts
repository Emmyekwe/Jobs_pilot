import { createAuthActions } from "@insforge/sdk/ssr";
import { NextRequest, NextResponse } from "next/server";

function buildLoginRedirect(request: NextRequest, reason: string) {
  const redirectUrl = new URL("/login", request.url);
  redirectUrl.searchParams.set("error", reason);

  const response = NextResponse.redirect(redirectUrl);
  response.cookies.delete("insforge_code_verifier");
  return response;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("insforge_code");
  const verifier = request.cookies.get("insforge_code_verifier")?.value;

  if (!code || !verifier) {
    return buildLoginRedirect(request, "oauth_callback_failed");
  }

  const dashboardUrl = new URL("/dashboard", request.url);
  const response = NextResponse.redirect(dashboardUrl);

  const auth = createAuthActions({
    requestCookies: request.cookies,
    responseCookies: response.cookies,
  });
  const { error } = await auth.exchangeOAuthCode(code, verifier);

  if (error) {
    console.error("[api/auth/callback]", error);
    return buildLoginRedirect(request, "oauth_exchange_failed");
  }

  response.cookies.delete("insforge_code_verifier");
  return response;
}
