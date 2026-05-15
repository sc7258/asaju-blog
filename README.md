# Asaju Blog

Next.js(App Router)와 Tailwind CSS v4, 그리고 MDX를 활용하여 구축된 **정적 HTML 기반(Static Export) 개발자 블로그**입니다.
가볍고 빠른 로딩 속도와 미니멀한 디자인(다크모드 지원)을 특징으로 합니다.

## ✨ 주요 기능
- **로컬 마크다운 (MDX):** `src/posts/` 폴더에 마크다운 파일을 작성하여 블로그 글을 관리합니다.
- **정적 추출 (Static Export):** 데이터베이스 없이 빌드 타임에 순수 HTML/CSS/JS로 변환되어 빠른 속도와 무료 호스팅을 제공합니다.
- **다크 모드:** 시스템 설정 및 사용자 선택에 따른 라이트/다크 테마를 완벽히 지원합니다.
- **실시간 검색 (⌘K):** 블로그 내의 글 제목과 내용을 빠르게 검색할 수 있는 모달을 제공합니다.
- **TDD 기반 개발:** Jest와 React Testing Library를 통해 안정적인 컴포넌트 관리를 지향합니다.

## 🚀 시작하기

### 1. 패키지 설치
```bash
npm install
```

### 2. 로컬 개발 서버 실행
```bash
npm run dev
```
브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속하여 결과를 확인합니다.

---

## 🧪 테스트 실행 방법 (TDD)

이 프로젝트는 Jest와 React Testing Library를 사용하여 컴포넌트와 코어 로직을 테스트합니다.

**전체 테스트 실행 (1회)**
```bash
npm run test
```

**테스트 감시 모드 (개발 중 지속적인 테스트)**
```bash
npm run test:watch
```

---

## 📦 Cloudflare Pages 배포 방법

이 프로젝트는 `next.config.ts`에 `output: 'export'`가 설정되어 있어, Cloudflare Pages를 통해 무료로 매우 쉽게 배포할 수 있습니다.

1. 코드를 GitHub 저장소에 푸시(Push)합니다.
2. [Cloudflare 대시보드](https://dash.cloudflare.com/)에 로그인 후 **[Workers & Pages]** 메뉴로 이동합니다.
3. **[Create application]** -> **[Pages]** 탭 -> **[Connect to Git]**을 클릭하여 GitHub 저장소를 연결합니다.
4. 빌드 설정(Build settings) 화면에서 아래와 같이 입력합니다:
   - **Framework preset:** `Next.js (Static HTML Export)` 선택 (없을 경우 `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
5. **[Save and Deploy]** 버튼을 누르면 몇 분 뒤에 전 세계 어디서든 접속 가능한 블로그가 완성됩니다!
