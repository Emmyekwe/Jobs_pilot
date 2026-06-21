"use client";

import { useActionState, useEffect } from "react";

import { signInWithGitHub, signInWithGoogle } from "@/actions/auth";

type OAuthSignInFormProps = {
  callbackErrorMessage: string | null;
};

type AuthActionState = {
  success: boolean;
  redirectUrl?: string;
  error?: string;
};

const initialAuthActionState: AuthActionState = {
  success: false,
};

function getUiErrorMessage(
  callbackErrorMessage: string | null,
  authActionErrorMessage: string | undefined,
) {
  return authActionErrorMessage ?? callbackErrorMessage;
}

export function OAuthSignInForm({ callbackErrorMessage }: OAuthSignInFormProps) {
  const [googleState, googleAction, googlePending] = useActionState(
    signInWithGoogle,
    initialAuthActionState,
  );
  const [githubState, githubAction, githubPending] = useActionState(
    signInWithGitHub,
    initialAuthActionState,
  );

  useEffect(() => {
    if (googleState.success && googleState.redirectUrl) {
      window.location.assign(googleState.redirectUrl);
    }
  }, [googleState.redirectUrl, googleState.success]);

  useEffect(() => {
    if (githubState.success && githubState.redirectUrl) {
      window.location.assign(githubState.redirectUrl);
    }
  }, [githubState.redirectUrl, githubState.success]);

  const errorMessage = getUiErrorMessage(
    callbackErrorMessage,
    googleState.error ?? githubState.error,
  );

  return (
    <div className="space-y-3">
      {errorMessage ? (
        <p className="rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm font-medium leading-5 text-text-dark">
          {errorMessage}
        </p>
      ) : null}

      <form action={googleAction}>
        <button
          type="submit"
          className="w-full rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={googlePending || githubPending}
        >
          {googlePending ? "Redirecting..." : "Continue with Google"}
        </button>
      </form>

      <form action={githubAction}>
        <button
          type="submit"
          className="w-full rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-60"
          disabled={googlePending || githubPending}
        >
          {githubPending ? "Redirecting..." : "Continue with GitHub"}
        </button>
      </form>
    </div>
  );
}
