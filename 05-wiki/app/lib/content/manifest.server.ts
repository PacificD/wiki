import manifestData from "../../generated/content-manifest.json";
import { replaceWikiLinks } from "./wikilinks";
import type {
  AppShellData,
  ContentLink,
  ContentManifest,
  HomePageData,
  ManifestNoteEntry,
  NoteEntry,
  NotePageData,
  TaxonomyPageData,
  TaxonomyType,
} from "./types";

const manifest = manifestData as ContentManifest;

function getAppShellData(): AppShellData {
  return {
    noteTree: manifest.noteTree,
    taxonomyTree: manifest.taxonomyTree,
  };
}

function toPublicNoteEntry(note: ManifestNoteEntry): NoteEntry {
  const { rawBody: _rawBody, ...publicNote } = note;
  return publicNote;
}

function taxonomyLink(type: TaxonomyType, label: string): ContentLink {
  const entry = manifest.taxonomies[type].find((taxonomy) => {
    if (taxonomy.title === label) {
      return true;
    }

    const withoutExtension = taxonomy.relativePath.replace(/\.md$/i, "");
    return withoutExtension === label;
  });

  return {
    label,
    to: entry?.routePath,
  };
}

export function getHomePageData(): HomePageData {
  return {
    ...getAppShellData(),
    notes: manifest.notes.map(toPublicNoteEntry),
    taxonomies: manifest.taxonomies,
  };
}

export function getNotePageData(routePath: string): NotePageData | null {
  const note = manifest.notes.find((entry) => entry.routePath === routePath);

  if (!note) {
    return null;
  }

  return {
    ...getAppShellData(),
    routePath,
    note: toPublicNoteEntry(note),
    markdown: replaceWikiLinks(note.rawBody, manifest.wikiLinkMap),
    categoryLinks: note.frontmatter.categories.map((category) => taxonomyLink("categories", category)),
    subjectLinks: note.frontmatter.subjects.map((subject) => taxonomyLink("subjects", subject)),
  };
}

export function getTaxonomyPageData(
  taxonomyType: TaxonomyType,
  routePath: string,
): TaxonomyPageData | null {
  const collection =
    taxonomyType === "categories" ? manifest.taxonomies.categories : manifest.taxonomies.subjects;
  const taxonomy = collection.find((entry) => entry.routePath === routePath);

  if (!taxonomy) {
    return null;
  }

  return {
    ...getAppShellData(),
    routePath,
    taxonomy,
    notes: manifest.notes
      .filter((note) => taxonomy.noteRoutePaths.includes(note.routePath))
      .map(toPublicNoteEntry),
  };
}

export function getNotFoundPageData(): AppShellData {
  return getAppShellData();
}
