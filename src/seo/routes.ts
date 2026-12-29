export const SITE_URL = "https://mementomorning.com";
export const SITE_NAME = "Memento Morning";
export const SITE_DESCRIPTION =
  "A quiet daily Stoic practice with one quote and reflection prompt each morning.";
export const GITHUB_URL = "https://github.com/moottoast/mementomorning";
export const SOCIAL_IMAGE_PATH = "/social-preview.png";

export type RouteId = "home" | "about" | "mementoMori" | "faq" | "privacy";

export interface PublicRoute {
  id: RouteId;
  path: string;
  title: string;
  description: string;
  navLabel?: string;
}

export const publicRoutes = [
  {
    id: "home",
    path: "/",
    title: "Daily Stoic Quote | Memento Morning",
    description:
      "Begin your day with Memento Morning: one Stoic quote, one thoughtful reflection, and a calm prompt for building a steadier daily habit each day.",
    navLabel: "Home",
  },
  {
    id: "about",
    path: "/about",
    title: "About Memento Morning",
    description:
      "Learn what Memento Morning is, why it exists, who it is for, and how it helps people build a thoughtful morning habit with Stoic ideas over time.",
    navLabel: "About",
  },
  {
    id: "mementoMori",
    path: "/memento-mori",
    title: "What Is Memento Mori? | Memento Morning",
    description:
      "Explore the meaning of memento mori, its roots in Stoic philosophy, and how remembering mortality can support clearer daily choices with care.",
    navLabel: "Memento Mori",
  },
  {
    id: "faq",
    path: "/faq",
    title: "FAQ | Memento Morning",
    description:
      "Find answers about Memento Morning, daily quote updates, memento mori, open source contributions, privacy, and where to read the code today.",
    navLabel: "FAQ",
  },
  {
    id: "privacy",
    path: "/privacy",
    title: "Privacy Policy | Memento Morning",
    description:
      "Read the Memento Morning privacy policy, including what the site loads, what it does not collect, and how Cloudflare helps serve daily quotes.",
    navLabel: "Privacy",
  },
] as const satisfies PublicRoute[];

export type PublicRouteRecord = (typeof publicRoutes)[number];

export function normalizePath(pathname: string) {
  const path = pathname.split(/[?#]/)[0] || "/";
  if (path === "/") {
    return path;
  }

  return path.replace(/\/+$/, "");
}

export function getRouteByPath(pathname: string) {
  const normalizedPath = normalizePath(pathname);
  return publicRoutes.find((route) => route.path === normalizedPath);
}

export function canonicalUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function socialImageUrl() {
  return new URL(SOCIAL_IMAGE_PATH, SITE_URL).toString();
}

export function structuredData() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: new URL("/favicon.svg", SITE_URL).toString(),
      sameAs: [GITHUB_URL],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
  ];
}
