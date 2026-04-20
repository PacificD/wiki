import path from "node:path";

import { extractMarkdownBody, parseNoteFrontmatter } from "./frontmatter";
import { extractHeadings } from "./headings";
import { insertTreePath } from "./tree";
import type { ContentManifest, ManifestNoteEntry, TaxonomyEntry, TaxonomyType } from "./types";

type SourceFile = {
  relativePath: string;
  raw: string;
};

type BuildManifestInput = {
  notes: SourceFile[];
  categories: SourceFile[];
  subjects: SourceFile[];
};

function basenameWithoutExtension(relativePath: string): string {
  return path.basename(relativePath, ".md");
}

function withoutExtension(value: string): string {
  return value.replace(/\.md$/i, "");
}

function taxonomyRoute(type: TaxonomyType, relativePath: string): string {
  return `/taxonomies/${type}/${withoutExtension(relativePath)}`;
}

function noteRoute(relativePath: string): string {
  return `/notes/${withoutExtension(relativePath)}`;
}

function buildUniqueBasenameMap(files: SourceFile[]): Map<string, number> {
  const counts = new Map<string, number>();

  for (const file of files) {
    const basename = basenameWithoutExtension(file.relativePath);
    counts.set(basename, (counts.get(basename) ?? 0) + 1);
  }

  return counts;
}

export function buildManifest(input: BuildManifestInput): ContentManifest {
  const noteTree = [] as ContentManifest["noteTree"];
  const taxonomyTree = [] as ContentManifest["taxonomyTree"];
  const wikiLinkMap: Record<string, string> = {};
  const noteBasenameCounts = buildUniqueBasenameMap(input.notes);

  const notes: ManifestNoteEntry[] = input.notes
    .slice()
    .sort((left, right) => left.relativePath.localeCompare(right.relativePath))
    .map((file) => {
      const routePath = noteRoute(file.relativePath);
      const title = basenameWithoutExtension(file.relativePath);
      const rawBody = extractMarkdownBody(file.raw);
      const frontmatter = parseNoteFrontmatter(file.raw);
      const headings = extractHeadings(rawBody);
      const relativeId = withoutExtension(file.relativePath);

      wikiLinkMap[relativeId] = routePath;
      if ((noteBasenameCounts.get(title) ?? 0) === 1) {
        wikiLinkMap[title] = routePath;
      }

      insertTreePath(noteTree, relativeId.split("/"), routePath);

      return {
        title,
        routePath,
        relativePath: file.relativePath,
        sourcePath: path.join("02-Notes", file.relativePath),
        rawBody,
        frontmatter,
        headings,
      };
    });

  function buildTaxonomies(type: TaxonomyType, files: SourceFile[]): TaxonomyEntry[] {
    const basenameCounts = buildUniqueBasenameMap(files);

    return files
      .slice()
      .sort((left, right) => left.relativePath.localeCompare(right.relativePath))
      .map((file) => {
        const identifier = withoutExtension(file.relativePath);
        const title = basenameWithoutExtension(file.relativePath);
        const routePath = taxonomyRoute(type, file.relativePath);
        const aliases = new Set<string>([identifier]);

        if ((basenameCounts.get(title) ?? 0) === 1) {
          aliases.add(title);
        }

        const noteRoutePaths = notes
          .filter((note) =>
            type === "categories"
              ? note.frontmatter.categories.some((value) => aliases.has(value))
              : note.frontmatter.subjects.some((value) => aliases.has(value)),
          )
          .map((note) => note.routePath);

        insertTreePath(taxonomyTree, [type, ...identifier.split("/")], routePath);

        return {
          title,
          taxonomyType: type,
          routePath,
          relativePath: file.relativePath,
          sourcePath: path.join(type === "categories" ? "03-Categories" : "04-Subjects", file.relativePath),
          noteRoutePaths,
        };
      });
  }

  return {
    notes,
    taxonomies: {
      categories: buildTaxonomies("categories", input.categories),
      subjects: buildTaxonomies("subjects", input.subjects),
    },
    noteTree,
    taxonomyTree,
    wikiLinkMap,
  };
}
