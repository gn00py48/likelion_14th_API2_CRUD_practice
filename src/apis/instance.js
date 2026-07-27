import axios from "axios";

// TODO 1: API 서버 주소를 사용하는 instance 만들기
export const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 5000,
  // FormData를 사용하므로 Content-Type은 고정하지 않습니다.
});
