import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MovieForm from "../components/MovieForm";
import { getMovie, updateMovie } from "../apis/movieApi";
import * as S from "../styles/common.styled";

function MovieEditPage() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);

  // TODO 7-1: 기존 게시글을 불러와 수정 폼에 보여주기
  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovie(movieId);
      setMovie(data);
    };

    fetchMovie();
  }, [movieId]);

  // TODO 7-2: 수정한 내용을 저장하고 상세 페이지로 이동하기
  const handleUpdate = async (formData) => {
    const updated = await updateMovie(movieId, formData);
    navigate(`/movies/${updated.id}`);
  };

  if (!movie) return <S.StateText>불러오는 중…</S.StateText>;

  return (
    <S.Column>
      <S.PageTitle>영화 수정</S.PageTitle>
      <MovieForm
        initialName={movie.name}
        initialContent={movie.content}
        submitLabel="수정"
        onSubmit={handleUpdate}
      />
    </S.Column>
  );
}

export default MovieEditPage;
