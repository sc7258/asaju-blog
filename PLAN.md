# Asaju Blog - Development Plan (PLAN.md)

이 파일은 프로젝트의 진행 상황과 앞으로 구현해야 할 기능들의 체크리스트를 관리하는 공간입니다.

## 📝 1차 구현 완료 (Phase 1)
- [x] Next.js 16 + Tailwind CSS 초기화
- [x] Static Export (`output: 'export'`) 설정
- [x] MDX 파일 파싱 및 로컬 렌더링 (`next-mdx-remote`, `gray-matter`)
- [x] chahyunwoo.dev 스타일의 미니멀 레이아웃 적용
- [x] 다크모드/라이트모드 토글 구현 (`next-themes`)
- [x] TDD 환경 세팅 (Jest, React Testing Library)
- [x] 카테고리 필터링 기능 (TDD)
- [x] ⌘K 검색 모달 기능 (TDD)

## 🚀 향후 과제 (Phase 2)
- [ ] SEO 및 메타태그 최적화 (Sitemap, RSS 생성)
- [ ] 블로그 글에 Giscus(댓글 기능) 연동
- [ ] 코드 블록 Syntax Highlighting (Prism.js 또는 Shiki) 적용
- [ ] 페이지네이션(Pagination) 또는 무한 스크롤 구현
- [ ] 배포 (GitHub Pages 또는 Vercel/Cloudflare Pages)
