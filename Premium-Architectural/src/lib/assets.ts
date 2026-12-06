const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(src: string): string {
  if (
    !src ||
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src;
  }
  const clean = src.startsWith("/") ? src : `/${src}`;
  return `${BASE_PATH}${clean}`;
}
