import { NavLink } from "react-router";

import type { TreeNode } from "../lib/content/types";

type FolderTreeProps = {
  currentPath: string;
  nodes: TreeNode[];
  title: string;
};

type TreeBranchProps = {
  currentPath: string;
  nodes: TreeNode[];
};

function TreeBranch({ currentPath, nodes }: TreeBranchProps) {
  return (
    <ul className="tree-branch">
      {nodes.map((node) => (
        <li key={`${node.label}:${node.routePath ?? "group"}`}>
          {node.routePath ? (
            <NavLink
              className={({ isActive }) => (isActive ? "tree-link is-active" : "tree-link")}
              to={node.routePath}
            >
              {node.label}
            </NavLink>
          ) : (
            <span className="tree-group">{node.label}</span>
          )}
          {node.children.length > 0 ? (
            <TreeBranch currentPath={currentPath} nodes={node.children} />
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function FolderTree({ currentPath, nodes, title }: FolderTreeProps) {
  return (
    <nav aria-label={title} className="folder-tree">
      <h2>{title}</h2>
      <TreeBranch currentPath={currentPath} nodes={nodes} />
    </nav>
  );
}
