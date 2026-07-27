import * as C from "../styles/common.styled";
import * as S from "./MovieCard.styled";
import { getImageUrl } from "../utils/getImageUrl";

// 부모에게 받은 게시글 한 개를 카드로 보여줍니다.
function MovieCard({ movie }) {
  return (
    <S.Card>
      {movie.image && (
        <S.CardImg src={getImageUrl(movie.image)} alt={movie.name} />
      )}

      <S.CardBody>
        <strong>{movie.name}</strong>
        <S.CardContent to={`/movies/${movie.id}`}>{movie.content}</S.CardContent>

        <C.TagList>
          {movie.tags?.map((tag) => (
            <C.Tag key={tag}>#{tag}</C.Tag>
          ))}
        </C.TagList>
      </S.CardBody>
    </S.Card>
  );
}

export default MovieCard;
