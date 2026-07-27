import * as S from "./Hero.styled";

const TAGS = [
  "아기사자", "고성채", "김세진", "김채현", "노윤서", "손효리", "유설희",
  "윤재원", "이승원", "이현우", "이효령", "이희수", "허현",
];

function Hero() {
  return (
    <S.Hero>
      <S.Glow aria-hidden="true" />
      <S.Inner>
        <S.Eyebrow>
          <span>SV4 · API2 &amp; DEPLOY</span>
          <b>실습</b>
        </S.Eyebrow>
        <S.Title>
          MOVIE<span>LOG</span>
        </S.Title>
        <S.Sub>
          멋쟁이사자처럼 14기 <em>프론트엔드</em>.<br />
          여름방학 4주차 <em>API2 & Deploy session</em> 실습
        </S.Sub>
        <S.Chips>
          <S.Chip><b>실습</b> React · axios · styled-components · CRUD</S.Chip>
          <S.Chip><b>제작자</b> 강근우</S.Chip>
        </S.Chips>
      </S.Inner>

      <S.Marquee aria-hidden="true">
        <S.Track>
          {[...TAGS, ...TAGS].map((t, i) => (
            <S.MTag key={i}><span>#</span>{t}</S.MTag>
          ))}
        </S.Track>
      </S.Marquee>
    </S.Hero>
  );
}

export default Hero;
