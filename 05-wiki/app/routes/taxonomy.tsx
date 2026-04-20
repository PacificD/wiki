import { data, useLoaderData, type LoaderFunctionArgs } from "react-router";

import { AppShell } from "../components/app-shell";
import { NoteList } from "../components/note-list";
import { getNotFoundPageData, getTaxonomyPageData } from "../lib/content/manifest.server";
import type { TaxonomyType } from "../lib/content/types";

const TAXONOMY_TOC = [
  { depth: 2, text: "Overview", id: "overview" },
  { depth: 2, text: "Related Notes", id: "related-notes" },
];

function isTaxonomyType(value: string | undefined): value is TaxonomyType {
  return value === "categories" || value === "subjects";
}

export async function loader({ params }: LoaderFunctionArgs) {
  const taxonomyType = params.taxonomyType;
  const splat = params["*"];

  if (!isTaxonomyType(taxonomyType) || !splat) {
    return data(
      {
        kind: "not-found" as const,
        ...getNotFoundPageData(),
      },
      { status: 404 },
    );
  }

  const routePath = `/taxonomies/${taxonomyType}/${splat}`;
  const taxonomyData = getTaxonomyPageData(taxonomyType, routePath);

  if (!taxonomyData) {
    return data(
      {
        kind: "not-found" as const,
        ...getNotFoundPageData(),
      },
      { status: 404 },
    );
  }

  return {
    kind: "taxonomy" as const,
    ...taxonomyData,
  };
}

export default function TaxonomyRoute() {
  const data = useLoaderData<typeof loader>();

  if (data.kind === "not-found") {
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

  return (
    <AppShell
      currentPath={data.routePath}
      noteTree={data.noteTree}
      taxonomyTree={data.taxonomyTree}
      toc={TAXONOMY_TOC}
    >
      <section id="overview">
        <h1>{data.taxonomy.title}</h1>
        <p>Taxonomy type: {data.taxonomy.taxonomyType}</p>
      </section>
      <section id="related-notes">
        <NoteList notes={data.notes} title="Related Notes" />
      </section>
    </AppShell>
  );
}
