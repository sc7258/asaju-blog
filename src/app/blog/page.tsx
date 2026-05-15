import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold mb-8">블로그</h1>
      <div className="space-y-6">
        {posts.map((post) => (
          <article key={post.slug} className="border border-gray-200 dark:border-gray-800 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <Link href={`/blog/${post.slug}`} className="block">
              <h2 className="text-2xl font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {post.title}
              </h2>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">{post.date}</p>
            {post.description && <p className="mt-4 text-gray-700 dark:text-gray-300">{post.description}</p>}
          </article>
        ))}
        {posts.length === 0 && <p className="text-gray-500">게시글이 없습니다.</p>}
      </div>
    </div>
  );
}
