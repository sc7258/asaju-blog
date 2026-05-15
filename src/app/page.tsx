import { getAllPosts } from "@/lib/posts";
import BlogMain from "@/components/BlogMain";

export default function Home() {
  const posts = getAllPosts();
  
  // Get unique categories from posts, ignoring undefined
  const categories = Array.from(
    new Set(posts.map((post) => post.category).filter(Boolean))
  ) as string[];

  return <BlogMain initialPosts={posts} categories={categories} />;
}
