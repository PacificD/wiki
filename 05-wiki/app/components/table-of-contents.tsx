import type { Heading } from "../lib/content/types";

type TableOfContentsProps = {
  items: Heading[];
};

export function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Table of contents" className="toc">
      <h2>On this page</h2>
      <ul>
        {items.map((item) => (
          <li data-depth={item.depth} key={item.id}>
            <a href={`#${item.id}`}>{item.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
