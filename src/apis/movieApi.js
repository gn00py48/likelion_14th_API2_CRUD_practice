import { instance } from "./instance";

// TODO 2-1: 게시글 전체 조회 API
export const getMovies = async () => {
  const res = await instance.get("/");
  return res.data;
};

// TODO 2-2: 게시글 등록 API
export const createMovie = async (formData) => {
  const res = await instance.post("/", formData);
  return res.data;
};

// TODO 2-3: 게시글 상세 조회 API
export const getMovie = async (movieId) => {
  const res = await instance.get(`/${movieId}`);
  return res.data;
};

// TODO 2-6: 게시글 수정 API
export const updateMovie = async (movieId, formData) => {
  const res = await instance.patch(`/${movieId}`, formData);
  return res.data;
};

// TODO 2-7: 게시글 삭제 API
export const deleteMovie = async (movieId) => {
  await instance.delete(`/${movieId}`);
};
