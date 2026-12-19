import Image from "next/image";
import { SiteVideo } from "@/components/ui/SiteVideo";
import { cn } from "@/lib/cn";
import type { MediaAsset } from "@/lib/media";

type SiteMediaProps = {
  asset: MediaAsset;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function SiteMedia({
  asset,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: SiteMediaProps) {
  const posterSrc = asset.kind === "video" ? asset.poster : asset.src;

  if (asset.kind === "video") {
    return (
      <>
        <Image
          src={posterSrc}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          className={cn("object-cover", className)}
        />
        <SiteVideo
          src={asset.src}
          alt={alt}
          className={className}
          priority={priority}
        />
      </>
    );
  }

  return (
    <Image
      src={posterSrc}
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      className={cn("object-cover", className)}
    />
  );
}
