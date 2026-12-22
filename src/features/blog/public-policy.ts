const PUBLIC_BLOG_PATH = /^\/(?:(es|en)\/)?blog(?:\/|$)/;

export function isPublicBlogEnabled(nodeEnv: string | undefined): boolean {
  void nodeEnv;
  return true;
}

/** The blog stays reachable by URL, but production does not link to it yet. */
export function isBlogLinkVisible(nodeEnv: string | undefined): boolean {
  return isPublicBlogEnabled(nodeEnv) && nodeEnv !== "production";
}

export function getPublicBlogRedirect(
  pathname: string,
  nodeEnv: string | undefined,
): string | null {
  if (isPublicBlogEnabled(nodeEnv)) return null;

  const match = pathname.match(PUBLIC_BLOG_PATH);
  const locale = match?.[1];
  return match ? (locale === "en" ? "/en" : "/") : null;
}
