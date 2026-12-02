/** Resolve local public/ assets and keep absolute URLs unchanged. */
export const asset = (path: string) => {
  if (/^https?:\/\//i.test(path)) return path;
  return path.startsWith("/") ? path : "/" + path;
};
