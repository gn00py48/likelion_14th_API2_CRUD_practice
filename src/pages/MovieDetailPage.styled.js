import styled from "styled-components";
import { fadeUp } from "../styles/common.styled";

// MovieDetailPage 전용 스타일 (리소 인쇄 버전).
export const DetailImg = styled.img`
  width: 100%;
  border: 1.5px solid var(--line-strong);
  box-shadow: 8px 8px 0 var(--ink);
  margin-bottom: 26px;
  animation: ${fadeUp} 0.5s both;
`;

export const Content = styled.p`
  font-family: var(--f-body);
  font-size: 17px;
  line-height: 1.72;
  margin: 0 0 18px;
  white-space: pre-wrap;
`;

export const Actions = styled.div`
  display: flex;
  gap: 12px;
  margin: 24px 0;
  padding-bottom: 24px;
  border-bottom: 2px solid var(--line-strong);
`;
