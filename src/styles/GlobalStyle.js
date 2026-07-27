import { createGlobalStyle } from "styled-components";

// 앱 전체 전역 스타일입니다. (리셋 + 폰트 + 디자인 토큰)
// 콘셉트: "리소 인쇄 / 편집디자인". 종이색 배경 + 잉크 그리드 + 형광 오렌지 한 도수 +
//         하드 오프셋 그림자 + 각진 모서리. (14th-FE-API 세션 레포 디자인 차용)
// 기본은 라이트(종이), data-theme="dark" 면 다크 잉크.
export const GlobalStyle = createGlobalStyle`
  /* ── 라이트(기본): 따뜻한 종이 ── */
  :root {
    --bg:        #f5f0e6;   /* 종이색 */
    --bg-elev:   #fffdf8;   /* 카드 (배경보다 살짝 밝게) */
    --bg-elev-2: #efe8d8;
    --text:  #17120d;       /* 잉크 블랙 */
    --muted: #6b5f52;
    --faint: #918573;

    --line:        rgba(23, 18, 13, 0.14);  /* 옅은 선 */
    --line-strong: #17120d;                 /* 또렷한 잉크 테두리 */
    --ink:         #17120d;                  /* 하드 오프셋 그림자 색 */

    --primary:       #ff4d14;   /* 형광 오렌지 */
    --primary-light: #ffe2d2;
    --primary-dark:  #c7300a;
    --danger:        #c7300a;

    --grid:  rgba(23, 18, 13, 0.05);
    --grain: 0.16;

    --radius: 0px;   /* 각진 모서리 */
    --maxw: 1140px;

    --f-disp: "Archivo", "Pretendard", -apple-system, "Malgun Gothic", sans-serif;
    --f-body: "Pretendard", "Archivo", -apple-system, "Malgun Gothic", sans-serif;
    --f-mono: "DM Mono", "Pretendard", ui-monospace, monospace;
  }

  /* ── 다크: 잉크 ── */
  :root[data-theme="dark"] {
    --bg:        #14100c;
    --bg-elev:   #1e1812;
    --bg-elev-2: #2a2018;
    --text:  #f7f1e6;
    --muted: #a29483;
    --faint: #7a6e5e;

    --line:        rgba(247, 241, 230, 0.14);
    --line-strong: #f7f1e6;
    --ink:         #000000;

    --primary:       #ff6b33;
    --primary-light: #3a241a;
    --primary-dark:  #ff8a5c;
    --danger:        #ff6b33;

    --grid:  rgba(247, 241, 230, 0.05);
    --grain: 0.1;
  }

  :root[data-theme="light"] {
    --bg: #f5f0e6; --bg-elev: #fffdf8; --bg-elev-2: #efe8d8;
    --text: #17120d; --muted: #6b5f52; --faint: #918573;
    --line: rgba(23,18,13,0.14); --line-strong: #17120d; --ink: #17120d;
    --primary: #ff4d14; --primary-light: #ffe2d2; --primary-dark: #c7300a; --danger: #c7300a;
    --grid: rgba(23,18,13,0.05); --grain: 0.16;
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  body {
    margin: 0;
    min-height: 100dvh;
    background-color: var(--bg);
    color: var(--text);
    font-family: var(--f-body);
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;

    /* 배경 모눈(그리드) */
    background-image:
      linear-gradient(to right, var(--grid) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid) 1px, transparent 1px);
    background-size: 72px 72px;
  }

  /* 종이 질감(노이즈) */
  body::after {
    content: "";
    position: fixed;
    inset: 0;
    z-index: 9999;
    pointer-events: none;
    opacity: var(--grain);
    mix-blend-mode: multiply;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }

  ::selection { background: var(--primary); color: var(--bg); }
  :focus-visible { outline: 2.5px solid var(--primary); outline-offset: 3px; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;
