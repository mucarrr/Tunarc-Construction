export type ImageAsset = {
  kind: "image";
  src: string;
  altKey: string;
};

export type VideoAsset = {
  kind: "video";
  src: string;
  poster: string;
  altKey: string;
};

export type MediaAsset = ImageAsset | VideoAsset;

/**
 * Swap files under `public/media` — keep paths here.
 * `altKey` maps to `media.alts.*` in messages.
 */
export const media = {
  hero: {
    kind: "video",
    src: "/media/hero/hero-skyline.mp4",
    poster: "/media/hero/hero-skyline-poster.jpg",
    altKey: "hero",
  },
  about: {
    kind: "video",
    src: "/media/about/superstructure.mp4",
    poster: "/media/about/superstructure-poster.jpg",
    altKey: "about",
  },
  services: {
    construction: {
      kind: "image",
      src: "/media/services/construction.jpg",
      altKey: "construction",
    },
    architecture: {
      kind: "image",
      src: "/media/services/architecture.jpg",
      altKey: "architecture",
    },
    management: {
      kind: "image",
      src: "/media/services/management.jpg",
      altKey: "management",
    },
    mep: {
      kind: "image",
      src: "/media/services/mep.jpg",
      altKey: "mep",
    },
    energy: {
      kind: "image",
      src: "/media/services/energy.jpg",
      altKey: "energy",
    },
  },
  approach: {
    innovation: {
      kind: "image",
      src: "/media/approach/innovation.jpg",
      altKey: "innovation",
    },
    value: {
      kind: "image",
      src: "/media/approach/value.jpg",
      altKey: "value",
    },
    energy: {
      kind: "image",
      src: "/media/approach/energy.jpg",
      altKey: "wind",
    },
  },
} as const satisfies {
  hero: VideoAsset;
  about: VideoAsset;
  services: Record<string, ImageAsset>;
  approach: Record<string, ImageAsset>;
};
