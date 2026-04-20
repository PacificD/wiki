import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import { requireAuthenticatedRequest } from "./lib/auth/guards.server";
import "./styles/app.css";

export async function loader({ request }: { request: Request }) {
  await requireAuthenticatedRequest(request);
  return null;
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function HydrateFallback() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <Meta />
        <Links />
      </head>
      <body>
        <p>Loading...</p>
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
