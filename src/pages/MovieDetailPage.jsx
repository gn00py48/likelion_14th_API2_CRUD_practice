import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovie, deleteMovie } from "../apis/movieApi";
import CommentSection from "../components/CommentSection";
import { getImageUrl } from "../utils/getImageUrl";
import * as C from "../styles/common.styled";
import * as S from "./MovieDetailPage.styled";

// 영화 상세 페이지 (상세조회 / 삭제 / 댓글)
function MovieDetailPage() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // TODO 5: URL의 movieId로 상세 게시글 불러오기
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setIsLoading(true);
        setMovie(await getMovie(movieId));
      } catch {
        setError("영화를 찾을 수 없어요.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovie();
  }, [movieId]);

  // TODO 7-3: 게시글을 삭제하고 메인 페이지로 이동하기
  const handleDelete = async () => {
    if (!window.confirm("이 기록을 삭제할까요?")) return;
    await deleteMovie(movieId);
    navigate("/");
  };

  if (isLoading) return <C.StateText>불러오는 중…</C.StateText>;
  if (error) return <C.StateText $error>{error}</C.StateText>;
  if (!movie) return null;

  return (
    <C.Column>
      {movie.image && (
        <S.DetailImg src={getImageUrl(movie.image)} alt={movie.name} />
      )}
      <C.PageTitle>{movie.name}</C.PageTitle>
      <S.Content>{movie.content}</S.Content>

      <C.TagList>
        {movie.tags?.map((tag) => (
          <C.Tag key={tag}>#{tag}</C.Tag>
        ))}
      </C.TagList>

      <S.Actions>
        <C.LinkButton to={`/movies/${movie.id}/edit`}>수정</C.LinkButton>
        <C.Button $danger onClick={handleDelete}>삭제</C.Button>
      </S.Actions>

      <CommentSection movieId={movie.id} />
    </C.Column>
  );
}

export default MovieDetailPage;
