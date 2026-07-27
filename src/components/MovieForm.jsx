import { useState } from "react";
import * as C from "../styles/common.styled";
import * as S from "./MovieForm.styled";

// 등록 페이지와 수정 페이지가 함께 사용하는 폼입니다.
function MovieForm({
  initialName = "",
  initialContent = "",
  submitLabel = "등록",
  onSubmit,
}) {
  const [name, setName] = useState(initialName);
  const [content, setContent] = useState(initialContent);
  const [imageFile, setImageFile] = useState(null);

  // TODO 4-1: 입력한 내용을 FormData에 담아 부모의 onSubmit 함수로 보내기
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("content", content);
    if (imageFile) formData.append("image", imageFile);

    onSubmit(formData);
  };

  return (
    <S.Form onSubmit={handleSubmit}>
      <S.Textarea
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="영화 제목"
        rows={1}
        required
      />
      <S.Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="영화에 대한 내용을 입력하세요"
        rows={4}
        required
      />

      <S.FileLabel>
        이미지 첨부 (선택)
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
      </S.FileLabel>

      <C.Button type="submit" $primary>
        {submitLabel}
      </C.Button>
    </S.Form>
  );
}

export default MovieForm;
