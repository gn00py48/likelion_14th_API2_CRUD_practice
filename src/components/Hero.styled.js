import styled, { keyframes } from "styled-components";

// Hero 전용 스타일 (리소 인쇄 버전).
const slide = keyframes`to { transform: translateX(-50%); }`;
const rise = keyframes`from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; }`;

export const Hero = styled.section`
  position: relative;
  overflow: hidden;
  background: var(--bg-elev);
  border: 2px solid var(--line-strong);
  box-shadow: 8px 8px 0 var(--ink);
  padding: clamp(32px, 5vw, 56px);
  margin-bottom: 46px;
`;

// 우상단에 찍힌 오렌지 판형 마크(윤곽)
export const Glow = styled.div`
  position: absolute;
  top: -46px;
  right: -46px;
  width: 190px;
  height: 190px;
  border: 3px solid var(--primary);
  transform: rotate(15deg);
  opacity: 0.55;
  pointer-events: none;
`;

export const Inner = styled.div`
  position: relative;
  z-index: 1;
`;

export const Eyebrow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-family: var(--f-mono);
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 20px;
  animation: ${rise} 0.6s both;

  b { color: var(--primary); font-weight: 600; }
`;

export const Title = styled.h1`
  font-family: var(--f-disp);
  font-weight: 800;
  text-transform: uppercase;
  line-height: 0.88;
  letter-spacing: -0.045em;
  margin: 0;
  font-size: clamp(3rem, 11vw, 7rem);
  animation: ${rise} 0.7s 0.05s both;

  /* "LOG" 를 오렌지로, 잉크가 살짝 밀려 찍힌 오프셋 느낌 */
  span {
    color: var(--primary);
    text-shadow: 5px 5px 0 var(--ink);
  }
`;

export const Sub = styled.p`
  font-family: var(--f-body);
  font-size: clamp(1rem, 2vw, 1.3rem);
  color: var(--text);
  font-weight: 500;
  line-height: 1.45;
  max-width: 36ch;
  margin: 24px 0 0;
  animation: ${rise} 0.7s 0.12s both;

  em { color: var(--primary); font-style: normal; font-weight: 700; }
`;

export const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
  animation: ${rise} 0.7s 0.18s both;
`;

export const Chip = styled.span`
  font-family: var(--f-mono);
  font-size: 12px;
  letter-spacing: 0.02em;
  color: var(--muted);
  background: var(--bg);
  border: 1.5px solid var(--line-strong);
  box-shadow: 3px 3px 0 var(--ink);
  padding: 8px 13px;

  b { color: var(--text); font-weight: 600; margin-right: 4px; }
`;

export const Marquee = styled.div`
  margin-top: 36px;
  padding-top: 24px;
  border-top: 2px solid var(--line-strong);
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
`;

export const Track = styled.div`
  display: flex;
  gap: 12px;
  width: max-content;
  animation: ${slide} 34s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    flex-wrap: wrap;
  }
`;

export const MTag = styled.span`
  font-family: var(--f-mono);
  font-size: 13px;
  white-space: nowrap;
  color: var(--text);
  background: var(--bg);
  border: 1.5px solid var(--line-strong);
  box-shadow: 2px 2px 0 var(--ink);
  padding: 8px 14px;

  span { color: var(--primary); }
`;
