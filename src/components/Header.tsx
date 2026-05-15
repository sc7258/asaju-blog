"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, Search as SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import SearchModal from "./SearchModal";
import { PostMeta } from "@/lib/posts";

interface HeaderProps {
  posts: PostMeta[];
}

export default function Header({ posts }: HeaderProps) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-black/80">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="text-xl font-bold font-mono tracking-tighter">
            &lt;asaju/&gt;
          </Link>
          <div className="flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
            <Link href="/blog" className="hover:text-black dark:hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/about" className="hover:text-black dark:hover:text-white transition-colors">
              About
            </Link>
            <div className="flex items-center gap-4 border-l pl-4 border-gray-200 dark:border-gray-800">
              <button
                aria-label="Search"
                className="hover:text-black dark:hover:text-white transition-colors"
                onClick={() => setIsSearchOpen(true)}
              >
                <SearchIcon className="h-5 w-5" />
              </button>
              <button
                aria-label="Toggle Dark Mode"
                className="hover:text-black dark:hover:text-white transition-colors"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {mounted ? (
                  theme === "dark" ? (
                    <Sun className="h-5 w-5" />
                  ) : (
                    <Moon className="h-5 w-5" />
                  )
                ) : (
                  <div className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        posts={posts} 
      />
    </>
  );
}
