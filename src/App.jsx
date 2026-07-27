import { Outlet } from "react-router-dom";
import * as C from "./styles/common.styled";
import * as S from "./App.styled";

// 모든 페이지가 공유하는 헤더와 본문입니다.
function App() {
  return (
    <S.Layout>
      <S.Header>
        <S.Logo to="/">MOVIELOG</S.Logo>
        <S.HeaderRight>
          <S.Badge>멋사 · FE 14기 · SV4</S.Badge>
          <C.LinkButton to="/movies/new" $primary>
            기록하기
          </C.LinkButton>
        </S.HeaderRight>
      </S.Header>

      <S.Main>
        <Outlet />
      </S.Main>
    </S.Layout>
  );
}

export default App;
