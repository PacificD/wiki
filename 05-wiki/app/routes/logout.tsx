import { redirect, type ActionFunctionArgs } from "react-router";

import { destroyAuthenticatedSessionCookie } from "../lib/auth/session.server";

export async function action(_args: ActionFunctionArgs) {
  return redirect("/login", {
    headers: {
      "Set-Cookie": await destroyAuthenticatedSessionCookie(),
    },
  });
}
