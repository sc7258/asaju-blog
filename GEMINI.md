# Gemini CLI Project Rules (GEMINI.md)

이 파일은 팀 전체가 공유하는 프로젝트 아키텍처, 개발 규칙, 코딩 컨벤션, 그리고 워크플로우를 정의하는 공간입니다.
Gemini CLI는 작업 시 이 파일의 지침을 최우선으로 따릅니다.

## 개발 컨벤션
- **Framework:** Next.js (App Router), Static HTML Export (`output: 'export'`)
- **Styling:** Tailwind CSS (v4) with Typography plugin
- **Testing:** Jest + React Testing Library를 활용한 TDD (Test-Driven Development) 지향
- **State/Components:** 클라이언트 로직이 필요한 경우만 `"use client"` 명시, 그 외에는 RSC(React Server Components) 사용

## 데이터 구조
- 블로그 포스트는 `src/posts/` 하위의 `.mdx` 또는 `.md` 파일로 작성
- Frontmatter 필수 필드: `title`, `date`, `category` (옵션: `description`)
