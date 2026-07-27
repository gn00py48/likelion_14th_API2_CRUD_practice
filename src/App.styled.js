import styled from "styled-components";
import { Link } from "react-router-dom";

export const Layout = styled.div`
  position: relative;
  z-index: 2;
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 44px);
`;

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 78px;
  margin-bottom: 30px;
  background: var(--bg);
  border-bottom: 2px solid var(--line-strong);

  /* 헤더 아래 사선 오렌지 스트립 */
  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -9px;
    height: 7px;
    background-image: repeating-linear-gradient(
      -45deg,
      var(--primary) 0 2px,
      transparent 2px 7px
    );
  }
`;

export const Logo = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 11px;
  font-family: var(--f-disp);
  font-weight: 800;
  font-size: 19px;
  letter-spacing: -0.02em;
  text-transform: uppercase;

  /* 앞에 찍힌 오렌지 판형 마크 */
  &::before {
    content: "";
    width: 15px;
    height: 15px;
    background: var(--primary);
    box-shadow: 2px 2px 0 var(--ink);
  }
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const Badge = styled.span`
  font-family: var(--f-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text);
  background: var(--bg-elev);
  border: 1.5px solid var(--line-strong);
  box-shadow: 2px 2px 0 var(--ink);
  padding: 6px 11px;

  @media (max-width: 680px) { display: none; }
`;

export const Main = styled.main`
  padding: 20px 0 110px;
`;
