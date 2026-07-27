# 🎬 SV4 — MOVIELOG (완성본)

영화 감상을 남기는 피드 앱을 **실제 영화 API에 연결**하고 **배포**하는 예제입니다.
`GET`(조회)을 넘어 **C·R·U·D 전체 + 이미지 업로드 + 댓글**을 다룹니다.

> ✅ 이 프로젝트는 **동작하는 완성본**입니다. (`.env` 만 채우면 바로 실행됩니다)
> 코드 곳곳의 **`TODO 1` ~ `TODO 7`** 주석은 API 연결 실습 순서를 표시합니다.
> 실습으로 낼 땐 해당 함수/핸들러의 **본문만 지우고** 나눠주면 그대로 과제가 됩니다.
> API 스펙은 함께 받은 **`명세서.md`** 를 기준으로 합니다.

---

## 1. 실행하기

```bash
npm install
cp .env.example .env      # .env 안의 주소를 세션 서버 주소로 교체
npm run dev
```

`.env`:

```
VITE_API_BASE_URL=https://<세션 서버 주소>
```

> ⚠️ `.env` 는 git 에 올라가지 않습니다(`.gitignore`). 배포 사이트에는 환경변수를 따로 등록해야 합니다. (아래 6번)

---

## 2. 이 예제로 다루는 것

1. **파일 구조 분리** — API 호출을 컴포넌트에서 떼어 `apis/` 로 모음 (자원별 `movieApi` / `commentApi`)
2. **환경변수** — 서버 주소를 코드에 박지 않고 `.env` 로 관리
3. **CRUD ↔ HTTP 메서드** — 조회 GET · 등록 POST · 수정 PATCH · 삭제 DELETE
4. **multipart/form-data** — 이미지 파일 업로드 (JSON 아님)
5. **Path Parameter** — URL의 게시글 id 사용
6. **배포** — HTTPS · SPA 라우팅(새로고침 404) 문제 해결

---

## 3. 프로젝트 구조

```
src/
├── apis/                 ← ★ 핵심. API 호출을 여기 모음
│   ├── instance.js       ← baseURL·공통 설정
│   ├── movieApi.js       ← 게시글 CRUD API        (TODO 2)
│   └── commentApi.js     ← 댓글 조회·등록 API     (TODO 2)
├── components/           ← 컴포넌트 + 짝이 되는 *.styled.js (스타일 분리)
│   ├── MovieCard.jsx        · MovieCard.styled.js
│   ├── MovieForm.jsx        · MovieForm.styled.js   (TODO 4)
│   └── CommentSection.jsx   · CommentSection.styled.js  (TODO 6)
├── pages/
│   ├── MovieListPage.jsx   ← 목록 (API 연결 기본 패턴의 기준 예시)
│   ├── MovieCreatePage.jsx ← 등록
│   ├── MovieDetailPage.jsx  · MovieDetailPage.styled.js  ← 상세·삭제·댓글
│   └── MovieEditPage.jsx   ← 수정
├── styles/               ← 스타일 공통부
│   ├── GlobalStyle.js       ← 전역 리셋 + 디자인 토큰(CSS 변수)
│   └── common.styled.js     ← 공용 styled (Button/PageTitle/Grid/Tag 등)
├── router/router.jsx     ← 페이지 URL 연결
├── App.jsx · App.styled.js ← 공통 레이아웃(헤더)
└── main.jsx              ← 진입점 (GlobalStyle 적용)
```

> 🎨 **스타일 분리 규칙**: 화면(`*.jsx`)과 스타일(`*.styled.js`)을 파일로 나눴습니다.
> 컴포넌트 고유 스타일은 같은 폴더의 `<이름>.styled.js` 에, 여러 곳에서 쓰는 공용 스타일은
> `styles/common.styled.js` 에 둡니다. (styled-components v6 · 색상은 GlobalStyle 의 CSS 변수)

> 실습 순서는 `TODO 1 → 2 → 3 → 4 → 5 → 6 → 7`입니다.

---

## 4. 기능 목록 (Pass 기준)

배포된 사이트에서 아래가 모두 동작하면 통과입니다.

- 영화 **목록/상세** 조회 — 카드 → 상세 이동
- 영화 **등록** — 내용 + 이미지(**FormData**)로 새 글 작성
- 영화 **수정 / 삭제**
- **로딩/에러 처리** — 요청 중 로딩, 실패 시 에러 메시지
- **배포** — 접속 가능한 URL, 새로고침해도 안 깨짐

**가산점**: UX 디테일(삭제 확인창 등)

---

## 5. 감독 노트 — 반드시 밟는 함정 3개 🎬

| # | 함정 | 핵심 |
| - | ---- | ---- |
| ① | **영화 multipart / 댓글 JSON** | 영화 등록·수정은 `FormData`! JSON 으로 보내면 **415**. 댓글은 반대로 `{ content }`(JSON). |
| ② | **응답 데이터는 res.data** | axios 응답 전체가 아니라 화면에 필요한 `res.data` 를 반환합니다. |
| ③ | **삭제는 204, 본문 없음** | `DELETE` 성공엔 데이터가 없으므로 삭제 후 메인 페이지로 이동합니다. |

---

## 6. 배포 (Netlify 기준)

1. `npm run build` → `dist/` 확인
2. GitHub 에 push
3. Netlify → Add new site → 저장소 연결 (Build: `npm run build` / Publish: `dist`)
4. **환경변수 등록**: Site settings → Environment variables → `VITE_API_BASE_URL` (로컬 `.env` 는 안 올라감)
5. 배포 URL 에서 상세 페이지 **새로고침** 테스트
   - `public/_redirects` (`/*  /index.html  200`) 이미 포함 — 없으면 새로고침 시 404.

> 🔴 **HTTPS 필수**: 배포는 `https://` 인데 API 가 `http://` 면 브라우저가 막습니다(Mixed Content). `VITE_API_BASE_URL` 이 `https://` 인지 확인.

---

## 7. 제출

- **제출물**: ① 배포 URL  ② GitHub 저장소 링크
- **마감**: 다음 세션 전날 자정  *(← 실제 마감으로 교체)*
- **제출처**: *(노션 폼 / 디스코드 등 실제 채널로 교체)*
