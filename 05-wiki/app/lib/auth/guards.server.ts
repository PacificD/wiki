import { redirect } from "react-router";

import { readAuthenticatedSession } from "./session.server";

const PUBLIC_PATH_PATTERNS = [
  /^\/login$/,
  /^\/assets(?:\/|$)/,
  /^\/favicon\.ico$/,
  /^\/robots\.txt$/,
  /^\/manifest\.webmanifest$/,
];

export function isPublicPath(pathname: string) {
  return PUBLIC_PATH_PATTERNS.some((pattern) => pattern.test(pathname));
}

export function buildLoginRedirect(url: URL) {
  const redirectTo = `${url.pathname}${url.search}`;

  return `/login?redirectTo=${encodeURIComponent(redirectTo)}`;
}

export async function requireAuthenticatedRequest(request: Request) {
  const url = new URL(request.url);

  if (isPublicPath(url.pathname)) {
    return;
  }

  const session = await readAuthenticatedSession(request);

  if (!session.isAuthenticated) {
    throw redirect(buildLoginRedirect(url));
  }
}
