// GitHub Pages serves this project site under /gostoso-bakery-demo/.
// next/link and next/script add basePath automatically, but next/image with
// images.unoptimized does NOT, so local asset paths must be prefixed manually.
export const BASE_PATH = "/gostoso-bakery-demo";

export function withBasePath(src: string) {
  if (!src.startsWith("/") || src.startsWith(BASE_PATH + "/")) return src;
  return BASE_PATH + src;
}
