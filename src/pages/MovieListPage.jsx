import { useEffect, useState } from "react";
import { getMovies } from "../apis/movieApi";
import Hero from "../components/Hero";
import MovieCard from "../components/MovieCard";
import * as S from "../styles/common.styled";

function MovieListPage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // TODO 3: 메인 페이지가 열리면 게시글 목록 불러오기
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        const data = await getMovies();
        setMovies(data);
      } catch {
        setError("영화 목록을 불러오지 못했어요.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovies();
  }, []);

  return (
    <>
      <Hero />
      <section>
        <S.PageTitle>피드</S.PageTitle>

        {isLoading ? (
          <S.StateText>불러오는 중…</S.StateText>
        ) : error ? (
          <S.StateText $error>{error}</S.StateText>
        ) : movies.length === 0 ? (
          <S.StateText>아직 기록된 영화가 없어요. 첫 기록을 남겨보세요!</S.StateText>
        ) : (
          <S.Grid>
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </S.Grid>
        )}
      </section>
    </>
  );
}

export default MovieListPage;
