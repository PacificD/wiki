export type TaxonomyType = "categories" | "subjects";

export type Heading = {
  depth: number;
  text: string;
  id: string;
};

export type NoteFrontmatter = {
  categories: string[];
  subjects: string[];
  status?: string;
  date?: string;
};

export type NoteEntry = {
  title: string;
  routePath: string;
  relativePath: string;
  sourcePath: string;
  rawBody?: string;
  frontmatter: NoteFrontmatter;
  headings: Heading[];
};

export type ManifestNoteEntry = NoteEntry & {
  rawBody: string;
};

export type TaxonomyEntry = {
  title: string;
  taxonomyType: TaxonomyType;
  routePath: string;
  relativePath: string;
  sourcePath: string;
  noteRoutePaths: string[];
};

export type TreeNode = {
  label: string;
  routePath?: string;
  children: TreeNode[];
};

export type ContentManifest = {
  notes: ManifestNoteEntry[];
  taxonomies: {
    categories: TaxonomyEntry[];
    subjects: TaxonomyEntry[];
  };
  noteTree: TreeNode[];
  taxonomyTree: TreeNode[];
  wikiLinkMap: Record<string, string>;
};

export type AppShellData = Pick<ContentManifest, "noteTree" | "taxonomyTree">;

export type ContentLink = {
  label: string;
  to?: string;
};

export type HomePageData = AppShellData & {
  notes: NoteEntry[];
  taxonomies: ContentManifest["taxonomies"];
};

export type NotePageData = AppShellData & {
  routePath: string;
  note: NoteEntry;
  markdown: string;
  categoryLinks: ContentLink[];
  subjectLinks: ContentLink[];
};

export type TaxonomyPageData = AppShellData & {
  routePath: string;
  taxonomy: TaxonomyEntry;
  notes: NoteEntry[];
};
