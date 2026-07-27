import styled from "styled-components";

// MovieForm 전용 스타일 (리소 인쇄 버전). 제출 버튼은 공용 Button 을 씁니다.
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: var(--bg-elev);
  border: 1.5px solid var(--line-strong);
  box-shadow: 7px 7px 0 var(--ink);
  padding: 26px;
`;

export const Textarea = styled.textarea`
  width: 100%;
  border: 1.5px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--text);
  padding: 14px;
  font: inherit;
  font-family: var(--f-body);
  line-height: 1.6;
  resize: vertical;

  &::placeholder { color: var(--muted); }
  &:focus { outline: none; border-color: var(--primary); box-shadow: 3px 3px 0 var(--primary); }
`;

export const FileLabel = styled.label`
  font-family: var(--f-mono);
  font-size: 12.5px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
  display: flex;
  flex-direction: column;
  gap: 10px;

  input[type="file"] { color: var(--muted); }
  input[type="file"]::file-selector-button {
    margin-right: 12px;
    padding: 8px 14px;
    border: 1.5px solid var(--line-strong);
    border-radius: var(--radius);
    background: var(--bg-elev);
    color: var(--text);
    font-family: var(--f-disp);
    font-weight: 700;
    box-shadow: 2px 2px 0 var(--ink);
    cursor: pointer;
    transition: transform 0.16s ease, box-shadow 0.16s ease;
  }
  input[type="file"]::file-selector-button:hover {
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 var(--primary);
  }
`;
