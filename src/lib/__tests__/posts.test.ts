import { getPostSlugs, getPostBySlug, getAllPosts } from '../posts';
import fs from 'fs';

jest.mock('fs');

describe('Posts Library', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  describe('getPostSlugs', () => {
    it('should return an array of markdown file names', () => {
      (fs.existsSync as jest.Mock).mockReturnValue(true);
      (fs.readdirSync as jest.Mock).mockReturnValue(['test1.mdx', 'test2.md', 'not-a-post.txt']);
      
      const slugs = getPostSlugs();
      expect(slugs).toEqual(['test1.mdx', 'test2.md']);
    });

    it('should return empty array if directory does not exist', () => {
      (fs.existsSync as jest.Mock).mockReturnValue(false);
      
      const slugs = getPostSlugs();
      expect(slugs).toEqual([]);
    });
  });

  describe('getPostBySlug', () => {
    it('should return null if file does not exist', () => {
      (fs.existsSync as jest.Mock).mockReturnValue(false);
      
      const post = getPostBySlug('non-existent');
      expect(post).toBeNull();
    });

    it('should parse mdx file and return post data', () => {
      (fs.existsSync as jest.Mock).mockImplementation((path: string) => path.endsWith('test.mdx'));
      (fs.readFileSync as jest.Mock).mockReturnValue(`---
title: "Test Title"
date: "2026-05-16"
description: "Test Description"
category: "Test Category"
---
Test Content`);

      const post = getPostBySlug('test');
      expect(post).not.toBeNull();
      expect(post?.meta.title).toBe('Test Title');
      expect(post?.meta.category).toBe('Test Category');
      expect(post?.content).toBe('Test Content');
    });
  });
});
