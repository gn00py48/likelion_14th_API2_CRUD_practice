import { useEffect, useState } from "react";
import { getComments, createComment } from "../apis/commentApi";
import * as C from "../styles/common.styled";
import * as S from "./CommentSection.styled";

// 상세 게시글의 댓글 목록과 작성 폼입니다.
function CommentSection({ movieId }) {
  const [comments, setComments] = useState([]);
  const [writer, setWriter] = useState("");
  const [text, setText] = useState("");

  // TODO 6-1: 상세 페이지가 열리면 댓글 목록 불러오기
  useEffect(() => {
    const fetchComments = async () => {
      const data = await getComments(movieId);
      setComments(data);
    };

    fetchComments();
  }, [movieId]);

  // TODO 6-2: 댓글을 등록하고 화면의 댓글 목록에 추가하기
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!writer.trim() || !text.trim()) return;
    const created = await createComment(movieId, writer.trim(), text.trim());
    setComments((prev) => [...prev, created]);
    setWriter("");
    setText("");
  };

  return (
    <S.Wrap>
      <S.Title>댓글 {comments.length}</S.Title>

      <S.Form onSubmit={handleAdd}>
        <S.Input
          value={writer}
          onChange={(e) => setWriter(e.target.value)}
          placeholder="작성자"
          required
        />
        <S.Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="댓글을 입력하세요"
          required
        />
        <C.Button type="submit">등록</C.Button>
      </S.Form>

      <S.List>
        {comments.map((c) => (
          <S.Item key={c.id}>
            <span><b>{c.writer}</b> · {c.content}</span>
          </S.Item>
        ))}
      </S.List>
    </S.Wrap>
  );
}

export default CommentSection;
