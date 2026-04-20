import { useLoaderData, type LoaderFunctionArgs } from "react-router";

import { AppShell } from "../components/app-shell";
import { MarkdownContent } from "../components/markdown-content";
import { MetadataBar } from "../components/metadata-bar";
import { getNotePageData } from "../lib/content/manifest.server";

export async function loader({ params }: LoaderFunctionArgs) {
  const splat = params["*"];

  if (!splat) {
    throw new Response("Not Found", { status: 404 });
  }

  const routePath = `/notes/${splat}`;
  const data = getNotePageData(routePath);

  if (!data) {
    throw new Response("Not Found", { status: 404 });
  }

  return data;
}

export default function NoteRoute() {
  const data = useLoaderData<typeof loader>();

  return (
    <AppShell
      currentPath={data.routePath}
      noteTree={data.noteTree}
      taxonomyTree={data.taxonomyTree}
      toc={data.note.headings}
    >
      <article>
        <h1>{data.note.title}</h1>
        <MetadataBar
          categories={data.categoryLinks}
          date={data.note.frontmatter.date}
          status={data.note.frontmatter.status}
          subjects={data.subjectLinks}
        />
        <MarkdownContent markdown={data.markdown} />
      </article>
    </AppShell>
  );
}
