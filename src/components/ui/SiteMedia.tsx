"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MediaAsset } from "@/lib/media";
import { cn } from "@/lib/cn";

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
  const [reduceMotion, setReduceMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || asset.kind !== "video" || reduceMotion) return;
    el.play().catch(() => {});
  }, [asset, reduceMotion]);

  if (asset.kind === "video" && !reduceMotion) {
    return (
      <video
        ref={videoRef}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={asset.poster}
        aria-label={alt}
      >
        <source src={asset.src} type="video/mp4" />
      </video>
    );
  }

  const src = asset.kind === "video" ? asset.poster : asset.src;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
