"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type SiteVideoProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

type NetworkInfo = {
  saveData?: boolean;
};

export function SiteVideo({
  src,
  alt,
  className,
  priority = false,
}: SiteVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowVideo, setAllowVideo] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [inView, setInView] = useState(priority);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: NetworkInfo })
      .connection;
    if (conn?.saveData) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAllowVideo(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !allowVideo || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          setInView(true);
        } else {
          setInView(false);
        }
      },
      { rootMargin: priority ? "0px" : "300px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [allowVideo, priority]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !allowVideo || !shouldLoad) return;

    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [allowVideo, shouldLoad, inView]);

  return (
    <div ref={containerRef} className="absolute inset-0">
      {allowVideo && shouldLoad ? (
        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
            ready ? "opacity-100" : "opacity-0",
            className,
          )}
          autoPlay
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
          aria-label={alt}
          onPlaying={() => setReady(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
