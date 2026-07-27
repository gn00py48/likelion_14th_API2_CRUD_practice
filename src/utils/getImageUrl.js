export const getImageUrl = (image) => {
  if (!image?.startsWith("/")) return image;

  const baseUrl = import.meta.env.VITE_API_BASE_URL.replace(/\/$/, "");
  return `${baseUrl}${image}`;
};
