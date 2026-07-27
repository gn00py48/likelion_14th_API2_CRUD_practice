import styled, { css, keyframes } from "styled-components";
import { Link } from "react-router-dom";

// 여러 화면에서 공통으로 쓰는 styled 컴포넌트 모음입니다. (리소 인쇄 버전)
// 사용법:  import * as C from "../styles/common.styled";  →  <C.Button $primary>

// 인쇄되듯 아래에서 떠오르는 등장 애니메이션. (이름은 호환을 위해 fadeUp 유지)
export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// 하드 오프셋 그림자 버튼 — 각지고, 눌리면 그림자가 오렌지로 바뀝니다.
const buttonBase = css`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border: 1.5px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--bg-elev);
  color: var(--text);
  font-family: var(--f-disp);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: 4px 4px 0 var(--ink);
  transition: transform 0.18s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.18s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.18s ease, color 0.18s ease;

  &:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--primary); }
  &:active { transform: translate(0, 0); box-shadow: 2px 2px 0 var(--ink); }

  ${(p) =>
    p.$primary &&
    css`
      background: var(--primary);
      color: #fff;
      border-color: var(--line-strong);
      &:hover { color: #fff; box-shadow: 6px 6px 0 var(--ink); }
    `}
  ${(p) =>
    p.$danger &&
    css`
      color: var(--danger);
      border-color: var(--danger);
      &:hover { background: var(--danger); color: #fff; box-shadow: 6px 6px 0 var(--ink); }
    `}
`;

export const Button = styled.button`
  ${buttonBase}
`;

export const LinkButton = styled(Link)`
  ${buttonBase}
`;

// 페이지 제목 — 왼쪽에 오렌지 판형 마크(잉크 그림자)가 찍힌 큰 제목.
export const PageTitle = styled.h1`
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--f-disp);
  font-size: clamp(26px, 4.4vw, 42px);
  font-weight: 800;
  letter-spacing: -0.035em;
  margin: 8px 0 30px;

  &::before {
    content: "";
    flex: none;
    width: 36px;
    height: 18px;
    background: var(--primary);
    box-shadow: 4px 4px 0 var(--ink);
  }
`;

export const StateText = styled.p`
  color: ${(p) => (p.$error ? "var(--danger)" : "var(--muted)")};
  text-align: center;
  padding: 64px 0;
  font-family: var(--f-mono);
  font-size: 14px;
  letter-spacing: 0.02em;
`;

// 넓은 폭에서 자동으로 여러 열이 되는 피드. 자식은 인쇄되듯 순차 등장.
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
  align-items: start;

  & > * { animation: ${fadeUp} 0.6s both cubic-bezier(0.2, 0.8, 0.2, 1); }
  & > *:nth-child(1) { animation-delay: 0.04s; }
  & > *:nth-child(2) { animation-delay: 0.12s; }
  & > *:nth-child(3) { animation-delay: 0.2s; }
  & > *:nth-child(4) { animation-delay: 0.28s; }
  & > *:nth-child(5) { animation-delay: 0.36s; }
  & > *:nth-child(n + 6) { animation-delay: 0.42s; }
`;

// 상세/등록/수정을 가운데로 모으는 컬럼.
export const Column = styled.div`
  max-width: 720px;
  margin: 0 auto;
`;

export const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

// 태그 pill — 본문에서 파싱된 해시태그를 보여줍니다. (클릭 이동 없이 표시 전용)
export const Tag = styled.span`
  font-family: var(--f-mono);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--text);
  background: var(--bg-elev);
  border: 1.5px solid var(--line-strong);
  padding: 4px 11px;
  box-shadow: 2px 2px 0 var(--ink);
  transition: transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;

  &:hover {
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 var(--primary);
    background: var(--primary-light);
  }
`;
