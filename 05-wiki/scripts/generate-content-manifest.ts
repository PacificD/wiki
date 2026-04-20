import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { buildManifest } from "../app/lib/content/manifest";
import { CONTENT_ROOTS } from "../app/lib/content/paths";

type SourceFile = {
  relativePath: string;
  raw: string;
};

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function readMarkdownFiles(root: string): Promise<SourceFile[]> {
  const base = path.resolve(projectRoot, root);

  async function readDirectory(directory: string): Promise<SourceFile[]> {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    const files = await Promise.all(
      entries.map(async (entry) => {
        const absolutePath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
          return readDirectory(absolutePath);
        }

        if (!entry.isFile() || !entry.name.endsWith(".md")) {
          return [];
        }

        const raw = await fs.readFile(absolutePath, "utf8");
        const relativePath = path.relative(base, absolutePath).replaceAll(path.sep, "/");

        return [{ relativePath, raw }];
      }),
    );

    return files.flat();
  }

  return readDirectory(base);
}

async function main() {
  const manifest = buildManifest({
    notes: await readMarkdownFiles(CONTENT_ROOTS.notes),
    categories: await readMarkdownFiles(CONTENT_ROOTS.categories),
    subjects: await readMarkdownFiles(CONTENT_ROOTS.subjects),
  });

  const outputPath = path.resolve(projectRoot, "app/generated/content-manifest.json");
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
}

void main();
