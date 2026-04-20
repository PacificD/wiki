import type { ReactNode } from "react";

import type { Heading, TreeNode } from "../lib/content/types";
import { FolderTree } from "./folder-tree";
import { TableOfContents } from "./table-of-contents";

type AppShellProps = {
  currentPath: string;
  noteTree: TreeNode[];
  taxonomyTree: TreeNode[];
  toc: Heading[];
  children: ReactNode;
};

export function AppShell({ currentPath, noteTree, taxonomyTree, toc, children }: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="left-rail">
        <FolderTree currentPath={currentPath} nodes={noteTree} title="Notes" />
        <FolderTree currentPath={currentPath} nodes={taxonomyTree} title="Taxonomies" />
      </aside>
      <main className="content-column">{children}</main>
      <aside className="right-rail">
        <TableOfContents items={toc} />
      </aside>
    </div>
  );
}
