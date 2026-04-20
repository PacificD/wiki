import matter from "gray-matter";

import type { NoteFrontmatter } from "./types";

function normalizeWikiValue(value: string): string {
  return value.replace(/^\[\[/, "").replace(/\]\]$/, "").trim();
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((entry) => normalizeWikiValue(String(entry)));
}

function normalizeDate(value: unknown): string | undefined {
  if (typeof value === "string") {
    return value;
  }

  if (value instanceof Date && Number.isFinite(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }

  return undefined;
}

export function parseNoteFrontmatter(markdown: string): NoteFrontmatter {
  const { data } = matter(markdown);

  return {
    categories: normalizeStringArray(data.categories),
    subjects: normalizeStringArray(data.subjects),
    status: typeof data.status === "string" ? data.status : undefined,
    date: normalizeDate(data.date),
  };
}

export function extractMarkdownBody(markdown: string): string {
  return matter(markdown).content.trim();
}
