import { data, useLoaderData } from "react-router";
import { AppShell } from "../components/app-shell";
import { getNotFoundPageData } from "../lib/content/manifest.server";

export async function loader() {
  return data(getNotFoundPageData(), { status: 404 });
}

export default function NotFoundRoute() {
  const data = useLoaderData<typeof loader>();

  return (
    <AppShell
      currentPath="/not-found"
      noteTree={data.noteTree}
      taxonomyTree={data.taxonomyTree}
      toc={[]}
    >
      <section>
        <h1>Page not found</h1>
        <p>The requested page does not exist.</p>
      </section>
    </AppShell>
  );
}
