import { instance } from "./instance";

// TODO 2-4: 댓글 조회 API
export const getComments = async (movieId) => {
  const res = await instance.get(`/${movieId}/comment`);
  return res.data;
};

// TODO 2-5: 댓글 작성 API
export const createComment = async (movieId, writer, content) => {
  const res = await instance.post(`/${movieId}/comment`, {
    writer,
    content,
  });
  return res.data;
};
