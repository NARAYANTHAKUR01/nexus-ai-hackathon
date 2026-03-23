import { Helmet } from "react-helmet-async";

type SeoJsonLd = Record<string, unknown> | Array<Record<string, unknown>>;

type SeoProps = {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImagePath?: string; // Can be relative (ex: "/og-image.png") or absolute.
  ogType?: string; // ex: "website", "event"
  noIndex?: boolean;
  jsonLd?: SeoJsonLd;
};

export const getSiteUrl = () => {
  const fromEnv = import.meta.env.VITE_SITE_URL as string | undefined;
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  if (typeof window !== "undefined" && window.location?.origin) return window.location.origin;
  return "";
};

const toAbsoluteUrl = (siteUrl: string, pathOrUrl: string) => {
  if (!pathOrUrl) return "";

  // Already absolute
  try {
    return new URL(pathOrUrl).toString();
  } catch {
    // continue
  }

  if (!siteUrl) return pathOrUrl;
  return new URL(pathOrUrl, siteUrl).toString();
};

const Seo = ({
  title,
  description,
  canonicalPath,
  ogImagePath = "/og-image.png",
  ogType = "website",
  noIndex = false,
  jsonLd,
}: SeoProps) => {
  const siteUrl = getSiteUrl();
  const canonicalUrl = canonicalPath ? toAbsoluteUrl(siteUrl, canonicalPath) : "";
  const ogImageUrl = ogImagePath ? toAbsoluteUrl(siteUrl, ogImagePath) : "";

  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : "";

  return (
    <Helmet>
      {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}

      <title>{title}</title>
      <meta name="description" content={description} />

      <meta name="robots" content={noIndex ? "noindex,nofollow" : "index,follow"} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="CodeSrijan" />
      {ogImageUrl ? <meta property="og:image" content={ogImageUrl} /> : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {ogImageUrl ? <meta name="twitter:image" content={ogImageUrl} /> : null}

      {jsonLdString ? (
        <script
          type="application/ld+json"
          // JSON-LD improves eligibility for rich results.
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
      ) : null}
    </Helmet>
  );
};

export default Seo;

