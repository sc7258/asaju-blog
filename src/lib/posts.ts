import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'src/posts');

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  category?: string;
};

export type Post = {
  meta: PostMeta;
  content: string;
};

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs.readdirSync(postsDirectory).filter(file => file.endsWith('.mdx') || file.endsWith('.md'));
}

export function getPostBySlug(slug: string): Post | null {
  const realSlug = slug.replace(/\.mdx?$/, '');
  
  const fullPathMdx = path.join(postsDirectory, `${realSlug}.mdx`);
  const fullPathMd = path.join(postsDirectory, `${realSlug}.md`);
  
  let fullPath = '';
  if (fs.existsSync(fullPathMdx)) {
    fullPath = fullPathMdx;
  } else if (fs.existsSync(fullPathMd)) {
    fullPath = fullPathMd;
  } else {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    meta: {
      ...data,
      slug: realSlug,
      title: data.title || realSlug,
      date: data.date || '',
      description: data.description || '',
      category: data.category || 'Uncategorized',
    },
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map(slug => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .map(post => post.meta)
    .sort((a, b) => (a.date > b.date ? -1 : 1));
  return posts;
}
