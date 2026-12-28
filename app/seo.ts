export const siteConfig = {
  name: "Icarus Strats",
  alternateName: "Icarus",
  url: "https://icarusstrats.com",
  webAppOrigin: "https://app.icarusstrats.com",
  title: "Free VALORANT Strategy Tool & Map Planner | Icarus Strats",
  description:
    "Draw on VALORANT maps, save lineups, and plan live with your team. Start in your browser without an account or review replays in the open-source Windows app.",
  ogImage: {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "The Icarus strategy board with an Ascent default drawn on the map",
  },
  // Plays in the apps that support a link-preview video (iMessage, Discord).
  // It opens and closes on ogImage, which every other app shows. The file is
  // versioned by name because apps cache it by URL.
  ogVideo: {
    url: "/og/home-v1.mp4",
    type: "video/mp4",
    width: 1200,
    height: 630,
  },
  author: {
    name: "Dara Adedeji",
    url: "https://x.com/daradoescode",
  },
  social: {
    x: "https://x.com/icarusstrats",
    creatorX: "https://x.com/daradoescode",
    github: "https://github.com/SunkenInTime/icarus",
    discord: "https://discord.gg/PN2uKwCqYB",
  },
  repository: "https://github.com/SunkenInTime/icarus",
  license: "https://github.com/SunkenInTime/icarus/blob/main/LICENSE",
} as const;

export const ascent = {
  path: "/strategies/ascent-a-execute",
  image: {
    url: "/strategies/ascent-a-execute.png",
    width: 1600,
    height: 900,
    alt: "Ascent A execute in Icarus with Omen smokes at Heaven and Tree and Jett’s entry from A Main",
  },
} as const;

export const sameAs = [
  siteConfig.social.github,
  siteConfig.social.x,
  siteConfig.social.creatorX,
  siteConfig.social.discord,
] as const;

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath}`;
}
