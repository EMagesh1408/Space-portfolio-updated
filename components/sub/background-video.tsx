"use client";

import { useEffect, useRef } from "react";

type BackgroundVideoProps = {
  src: string;
  className?: string;
};

/**
 * Decorative background video that only plays while it is on screen,
 * so off-screen videos do not waste CPU/battery.
 */
export const BackgroundVideo = ({ src, className }: BackgroundVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
    >
      <source src={src} type="video/webm" />
    </video>
  );
};
