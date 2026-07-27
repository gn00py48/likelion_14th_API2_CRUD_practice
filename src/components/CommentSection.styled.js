import styled from "styled-components";

// CommentSection 전용 스타일 (리소 인쇄 버전). 등록 버튼은 공용 Button 을 씁니다.
export const Wrap = styled.section`
  margin-top: 30px;
`;

export const Title = styled.h2`
  font-family: var(--f-mono);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0 0 16px;
`;

export const Form = styled.form`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
`;

export const Input = styled.input`
  flex: 1;
  border: 1.5px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--text);
  padding: 11px 14px;
  font: inherit;
  font-family: var(--f-body);

  &::placeholder { color: var(--muted); }
  &:focus { outline: none; border-color: var(--primary); box-shadow: 3px 3px 0 var(--primary); }
`;

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 14.5px;
  padding: 12px 16px;
  background: var(--bg-elev);
  border: 1.5px solid var(--line-strong);
  box-shadow: 3px 3px 0 var(--ink);
`;

export const DeleteBtn = styled.button`
  border: none;
  background: none;
  color: var(--muted);
  font-family: var(--f-mono);
  font-size: 12px;
  cursor: pointer;
  transition: color 0.16s ease;

  &:hover { color: var(--danger); }
`;
