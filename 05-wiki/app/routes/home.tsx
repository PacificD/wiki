import { Link, useLoaderData } from "react-router";

import { AppShell } from "../components/app-shell";
import { NoteList } from "../components/note-list";
import { getHomePageData } from "../lib/content/manifest.server";

const HOME_TOC = [
  { depth: 2, text: "Overview", id: "overview" },
  { depth: 2, text: "Notes", id: "notes" },
  { depth: 2, text: "Categories", id: "categories" },
  { depth: 2, text: "Subjects", id: "subjects" },
];

export async function loader() {
  return getHomePageData();
}

export default function HomeRoute() {
  const data = useLoaderData<typeof loader>();

  return (
    <AppShell
      currentPath="/"
      noteTree={data.noteTree}
      taxonomyTree={data.taxonomyTree}
      toc={HOME_TOC}
    >
      <section id="overview">
        <h1>Repository Notes</h1>
        <h2>Overview</h2>
        <p>A client-side reading workspace for notes, categories, and subjects.</p>
      </section>
      <section id="notes">
        <NoteList notes={data.notes} title="Notes" />
      </section>
      <section id="categories">
        <h2>Categories</h2>
        <ul className="note-list">
          {data.taxonomies.categories.map((entry) => (
            <li key={entry.routePath}>
              <Link to={entry.routePath}>{entry.title}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="subjects">
        <h2>Subjects</h2>
        <ul className="note-list">
          {data.taxonomies.subjects.map((entry) => (
            <li key={entry.routePath}>
              <Link to={entry.routePath}>{entry.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}
