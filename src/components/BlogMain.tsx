"use client";

import Link from "next/link";
import { useState } from "react";
import CategoryFilter from "./CategoryFilter";
import { PostMeta } from "@/lib/posts";

interface BlogMainProps {
  initialPosts: PostMeta[];
  categories: string[];
}

export default function BlogMain({ initialPosts, categories }: BlogMainProps) {
  const [currentCategory, setCurrentCategory] = useState("All");

  const filteredPosts =
    currentCategory === "All"
      ? initialPosts
      : initialPosts.filter((post) => post.category === currentCategory);

  return (
    <div className="flex flex-col lg:flex-row gap-12 pt-8">
      {/* Sidebar */}
      <aside className="w-full lg:w-48 shrink-0">
        <div className="sticky top-24 space-y-8">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 mb-4">
              Profile
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              개발자 블로그입니다. <br />
              지식과 경험을 기록합니다.
            </p>
          </div>
          
          <CategoryFilter
            categories={categories}
            currentCategory={currentCategory}
            onCategorySelect={setCurrentCategory}
          />
        </div>
      </aside>

      {/* Main Content */}
      <section className="flex-1">
        <div className="mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-bold">
            {currentCategory === "All" ? "Recent Posts" : `${currentCategory} Posts`}
          </h2>
        </div>
        
        <div className="flex flex-col gap-8">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="group flex flex-col gap-2">
              <Link href={`/blog/${post.slug}`} className="block">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>
              </Link>
              {post.description && (
                <p className="text-base text-gray-600 dark:text-gray-400 line-clamp-2">
                  {post.description}
                </p>
              )}
              <div className="flex items-center gap-3 text-sm text-gray-500 mt-2">
                <time dateTime={post.date}>{post.date}</time>
                <span>·</span>
                <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-medium">
                  {post.category}
                </span>
              </div>
            </article>
          ))}
          {filteredPosts.length === 0 && (
            <p className="text-gray-500">이 카테고리에 아직 작성된 포스트가 없습니다.</p>
          )}
        </div>
      </section>
    </div>
  );
}
