import { isValidElement, type ReactNode } from "react";
import rehypeHighlight from "rehype-highlight";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownContentProps = {
  markdown: string;
};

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

function extractText(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }

  if (Array.isArray(children)) {
    return children.map(extractText).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(children)) {
    return extractText(children.props.children);
  }

  return "";
}

export function MarkdownContent({ markdown }: MarkdownContentProps) {
  const slugger = createSlugger();

  return (
    <div className="markdown-content">
      <ReactMarkdown
        components={{
          h1: ({ children, ...props }) => {
            const id = slugger.slug(extractText(children));
            return (
              <h1 id={id} {...props}>
                {children}
              </h1>
            );
          },
          h2: ({ children, ...props }) => {
            const id = slugger.slug(extractText(children));
            return (
              <h2 id={id} {...props}>
                {children}
              </h2>
            );
          },
          h3: ({ children, ...props }) => {
            const id = slugger.slug(extractText(children));
            return (
              <h3 id={id} {...props}>
                {children}
              </h3>
            );
          },
          h4: ({ children, ...props }) => {
            const id = slugger.slug(extractText(children));
            return (
              <h4 id={id} {...props}>
                {children}
              </h4>
            );
          },
          h5: ({ children, ...props }) => {
            const id = slugger.slug(extractText(children));
            return (
              <h5 id={id} {...props}>
                {children}
              </h5>
            );
          },
          h6: ({ children, ...props }) => {
            const id = slugger.slug(extractText(children));
            return (
              <h6 id={id} {...props}>
                {children}
              </h6>
            );
          },
        }}
        rehypePlugins={[rehypeHighlight]}
        remarkPlugins={[remarkGfm]}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
