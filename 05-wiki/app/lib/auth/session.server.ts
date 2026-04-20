import { createCookie } from "react-router";

import { getAuthConfig } from "./config.server";

export const AUTH_COOKIE_NAME = "docs_gate_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

type SessionPayload = {
  authVersion: string;
  expiresAt: number;
  issuedAt: number;
};

function hasAuthSessionCookie(header: string) {
  return header
    .split(";")
    .some((part) => part.trim().startsWith(`${AUTH_COOKIE_NAME}=`));
}

function createSessionCookie() {
  const { isProduction, sessionSecret } = getAuthConfig();

  return createCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: "/",
    sameSite: "lax",
    secrets: [sessionSecret],
    secure: isProduction,
  });
}

function isSessionPayload(value: unknown): value is SessionPayload {
  if (!value || typeof value !== "object") {
    return false;
  }

  const payload = value as Record<string, unknown>;

  return (
    typeof payload.authVersion === "string" &&
    typeof payload.expiresAt === "number" &&
    Number.isFinite(payload.expiresAt) &&
    typeof payload.issuedAt === "number" &&
    Number.isFinite(payload.issuedAt)
  );
}

export async function createAuthenticatedSessionCookie() {
  const { authVersion } = getAuthConfig();
  const now = Date.now();

  return createSessionCookie().serialize({
    authVersion,
    expiresAt: now + SESSION_MAX_AGE_SECONDS * 1000,
    issuedAt: now,
  } satisfies SessionPayload);
}

export async function destroyAuthenticatedSessionCookie() {
  return createSessionCookie().serialize("", {
    expires: new Date(0),
    maxAge: 0,
  });
}

export async function readAuthenticatedSession(request: Request) {
  const header = request.headers.get("cookie");

  if (!header) {
    return { isAuthenticated: false, reason: "missing" } as const;
  }

  if (!hasAuthSessionCookie(header)) {
    return { isAuthenticated: false, reason: "missing" } as const;
  }

  const { authVersion } = getAuthConfig();

  const payload = await createSessionCookie().parse(header);

  if (!isSessionPayload(payload)) {
    return { isAuthenticated: false, reason: "invalid" } as const;
  }

  if (payload.authVersion !== authVersion) {
    return { isAuthenticated: false, reason: "version-mismatch" } as const;
  }

  if (payload.expiresAt <= Date.now()) {
    return { isAuthenticated: false, reason: "expired" } as const;
  }

  return { isAuthenticated: true, reason: "ok" } as const;
}
