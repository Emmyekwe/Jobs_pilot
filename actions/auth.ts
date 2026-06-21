"use server";

import { createAuthActions } from "@insforge/sdk/ssr";
import { cookies, headers } from "next/headers";

type OAuthProvider = "google" | "github";

type AuthActionResult = {
  success: boolean;
  redirectUrl?: string;
  error?: string;
};

async function getAppOrigin() {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders.get("x-forwarded-host");
  const host = forwardedHost ?? requestHeaders.get("host");

  if (host) {
    const forwardedProto = requestHeaders.get("x-forwarded-proto");
    const protocol = forwardedProto ?? (host.includes("localhost") ? "http" : "https");
    return `${protocol}://${host}`;
  }

  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}

async function signInWithProvider(provider: OAuthProvider): Promise<AuthActionResult> {
  try {
    const cookieStore = await cookies();
    const auth = createAuthActions({ cookies: cookieStore });
    const callbackUrl = new URL("/api/auth/callback", await getAppOrigin()).toString();
    const { data, error } = await auth.signInWithOAuth(provider, {
      redirectTo: callbackUrl,
      skipBrowserRedirect: true,
    });

    if (error || !data?.url || !data.codeVerifier) {
      console.error("[actions/auth.signInWithProvider]", error);
      return {
        success: false,
        error: "Unable to start login. Please try again.",
      };
    }

    cookieStore.set("insforge_code_verifier", data.codeVerifier, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    });

    return {
      success: true,
      redirectUrl: data.url,
    };
  } catch (error) {
    console.error("[actions/auth.signInWithProvider]", error);
    return {
      success: false,
      error: "Unable to start login. Please try again.",
    };
  }
}

export async function signInWithGoogle(
  _previousState: AuthActionResult,
  _formData: FormData,
) {
  return signInWithProvider("google");
}

export async function signInWithGitHub(
  _previousState: AuthActionResult,
  _formData: FormData,
) {
  return signInWithProvider("github");
}
