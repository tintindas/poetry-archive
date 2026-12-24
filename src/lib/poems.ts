import type { MarkdownInstance } from 'astro';

interface PoemFrontmatter {
  title: string;
  poet: string;
}

const modules = import.meta.glob<MarkdownInstance<PoemFrontmatter>>('../pages/poems/*.md');

export async function getPoems() {
  const poems = await Promise.all(Object.values(modules).map((load) => load()));
  return poems.map(({ frontmatter, url }) => ({
    title: frontmatter.title,
    poet: frontmatter.poet,
    url: url!,
  })).sort((a, b) => a.title.localeCompare(b.title, 'en'));
}

export const archiveUrl = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/`;
