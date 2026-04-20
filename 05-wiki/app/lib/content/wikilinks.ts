const WIKILINK_PATTERN = /\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g;

export function replaceWikiLinks(
  markdown: string,
  wikiLinkMap: Record<string, string>,
): string {
  return markdown.replace(WIKILINK_PATTERN, (_, target: string, alias?: string) => {
    const normalizedTarget = target.trim();
    const href = wikiLinkMap[normalizedTarget];
    const label = (alias ?? normalizedTarget.split("/").pop() ?? normalizedTarget).trim();

    return href
      ? `[${label}](${href})`
      : `\`${label}\``;
  });
}
