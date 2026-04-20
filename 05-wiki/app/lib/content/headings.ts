import type { Heading } from "./types";

function createSlugger() {
  const seen = new Map<string, number>();

  return {
    slug(text: string) {
      const base = text
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, "")
        .replace(/\s+/g, "-");

      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);

      return count === 0 ? base : `${base}-${count}`;
    },
  };
}

function normalizeHeadingText(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/<[^>]+>/g, "")
    .trim();
}

export function extractHeadings(markdown: string): Heading[] {
  const slugger = createSlugger();

  return markdown
    .split("\n")
    .flatMap((line) => {
      const match = /^(#{1,6})\s+(.+)$/.exec(line.trim());

      if (!match) {
        return [];
      }

      const text = normalizeHeadingText(match[2].trim());
      const id = slugger.slug(text);

      return [{ depth: match[1].length, text, id }];
    })
    .filter((heading) => heading.id.length > 0);
}
