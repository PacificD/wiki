import type { TreeNode } from "./types";

export function insertTreePath(
  tree: TreeNode[],
  segments: string[],
  routePath?: string,
): TreeNode[] {
  if (segments.length === 0) {
    return tree;
  }

  const [label, ...rest] = segments;
  const existing = tree.find((node) => node.label === label);
  const node = existing ?? { label, children: [] as TreeNode[] };

  if (!existing) {
    tree.push(node);
  }

  if (rest.length === 0 && routePath) {
    node.routePath = routePath;
  }

  insertTreePath(node.children, rest, routePath);

  return tree;
}
