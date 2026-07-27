import styled from "styled-components";
import { Link } from "react-router-dom";

// MovieCard 전용 스타일 (리소 인쇄 버전).
// 하드 오프셋 그림자 → hover 시 카드가 튀어오르고 그림자가 오렌지로 바뀝니다.
export const Card = styled.article`
  position: relative;
  background: var(--bg-elev);
  border: 1.5px solid var(--line-strong);
  box-shadow: 7px 7px 0 var(--ink);
  overflow: hidden;
  transition: transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);

  /* 우상단 화살표 마커 (hover 시 등장) */
  &::after {
    content: "→";
    position: absolute;
    top: 14px;
    right: 18px;
    font-family: var(--f-mono);
    font-size: 20px;
    color: var(--primary);
    opacity: 0;
    transform: translateX(-8px);
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  &:hover { transform: translate(-4px, -4px); box-shadow: 12px 12px 0 var(--primary); }
  &:hover::after { opacity: 1; transform: translateX(0); }
`;

export const CardImg = styled.img`
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-bottom: 1.5px solid var(--line-strong);
`;

export const CardBody = styled.div`
  padding: 20px 22px 24px;
`;

export const CardContent = styled(Link)`
  display: block;
  margin-bottom: 14px;
  font-family: var(--f-body);
  font-size: 15.5px;
  line-height: 1.55;
  color: var(--text);
  transition: color 0.16s ease;

  &:hover { color: var(--primary); }
`;
