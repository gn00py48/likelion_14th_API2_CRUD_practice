import { useNavigate } from "react-router-dom";
import MovieForm from "../components/MovieForm";
import { createMovie } from "../apis/movieApi";
import * as S from "../styles/common.styled";

function MovieCreatePage() {
  const navigate = useNavigate();

  // TODO 4-2: 게시글을 등록하고 상세 페이지로 이동하기
  const handleCreate = async (formData) => {
    try {
      const created = await createMovie(formData);
      navigate(`/movies/${created.id}`);
    } catch {
      alert("등록에 실패했어요. 내용을 확인해주세요.");
    }
  };

  return (
    <S.Column>
      <S.PageTitle>새 영화 기록</S.PageTitle>
      <MovieForm submitLabel="등록" onSubmit={handleCreate} />
    </S.Column>
  );
}

export default MovieCreatePage;
