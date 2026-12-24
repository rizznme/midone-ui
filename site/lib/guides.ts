// The guides (content/guides/*.md): how-tos for building with Midone UI, for people and for search.
// Read straight from the Markdown files, newest order first.
type Frontmatter = { title: string; description: string; published: string | Date; order: number };
type Module = { frontmatter: Frontmatter; Content: unknown; file: string };

const files = import.meta.glob<Module>("../content/guides/*.md", { eager: true });

export const guides = Object.entries(files)
  .map(([path, mod]) => ({ slug: path.split("/").pop()!.replace(/\.md$/, ""), ...mod.frontmatter, Content: mod.Content }))
  .sort((a, b) => a.order - b.order);
