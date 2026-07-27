import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import MovieListPage from "../pages/MovieListPage";
import MovieCreatePage from "../pages/MovieCreatePage";
import MovieDetailPage from "../pages/MovieDetailPage";
import MovieEditPage from "../pages/MovieEditPage";

// 화면(URL) → 페이지 컴포넌트 연결표입니다.
// App 이 공통 레이아웃(헤더)을 그리고, children 이 <Outlet/> 자리에 들어갑니다.
export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <MovieListPage /> },        // /              목록
      { path: "movies/new", element: <MovieCreatePage /> }, // /movies/new    등록
      { path: "movies/:movieId", element: <MovieDetailPage /> }, // 상세
      { path: "movies/:movieId/edit", element: <MovieEditPage /> }, // 수정
    ],
  },
]);
