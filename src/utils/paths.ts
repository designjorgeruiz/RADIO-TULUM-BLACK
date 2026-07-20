const baseUrl = import.meta.env.BASE_URL || "/";

export const withBase = (path: string) => {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  if (baseUrl === "/") {
    return path;
  }

  return `${baseUrl.replace(/\/$/, "")}${path}`;
};

export const assetPath = (path: string) => withBase(path);

export const stripBase = (path: string) => {
  if (baseUrl === "/") {
    return path;
  }

  const normalizedBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  return path === normalizedBase ? "/" : path.replace(new RegExp(`^${normalizedBase}`), "") || "/";
};
