import {
  Form,
  data,
  redirect,
  useActionData,
  useSearchParams,
  type ActionFunctionArgs,
} from "react-router";

import { getAuthConfig } from "../lib/auth/config.server";
import { createAuthenticatedSessionCookie } from "../lib/auth/session.server";

type ActionData = {
  error?: string;
};

const INVALID_REDIRECT_VALUE_PATTERN = /[\u0000-\u001F\u007F\\]/;

function sanitizeRedirect(value: string | null) {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    INVALID_REDIRECT_VALUE_PATTERN.test(value)
  ) {
    return "/";
  }

  return value;
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const password = formData.get("password");
  const redirectTo = sanitizeRedirect(formData.get("redirectTo")?.toString() ?? null);

  if (password !== getAuthConfig().password) {
    return data<ActionData>({ error: "Invalid password" }, { status: 400 });
  }

  return redirect(redirectTo, {
    headers: {
      "Set-Cookie": await createAuthenticatedSessionCookie(),
    },
  });
}

export default function LoginRoute() {
  const actionData = useActionData<typeof action>();
  const [searchParams] = useSearchParams();
  const redirectTo = sanitizeRedirect(searchParams.get("redirectTo"));

  return (
    <main>
      <h1>Private docs</h1>
      <p>Enter the shared password to continue.</p>
      <Form method="post" replace>
        <input name="redirectTo" type="hidden" value={redirectTo} />
        <label>
          Password
          <input autoComplete="current-password" name="password" type="password" />
        </label>
        {actionData?.error ? <p role="alert">{actionData.error}</p> : null}
        <button type="submit">Continue</button>
      </Form>
    </main>
  );
}
