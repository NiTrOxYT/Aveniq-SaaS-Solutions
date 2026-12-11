import { useEffect, useRef, useState } from "react";

const DESKTOP_MP4_URL = "/videos/hero-bg.mp4";
const MOBILE_MP4_URL = "/videos/hero-bg-mobile.mp4";
const WEBM_FALLBACK_URL = "/videos-webm/hero-bg.webm";

export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoActive, setVideoActive] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === "undefined") return;

    const loadHeroVideo = () => {
      if (video.querySelector("source")) return; // Already loaded
      const isMobile = window.innerWidth < 768;

      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");

      const mp4Source = document.createElement("source");
      mp4Source.src = isMobile ? MOBILE_MP4_URL : DESKTOP_MP4_URL;
      mp4Source.type = "video/mp4";
      video.appendChild(mp4Source);

      if (!isMobile) {
        const webmSource = document.createElement("source");
        webmSource.src = WEBM_FALLBACK_URL;
        webmSource.type = "video/webm";
        video.appendChild(webmSource);
      }

      video.load();
      video.play().catch(() => {
        // Fallback: loadeddata still reveals the first frame cleanly when autoplay is restricted
      });
    };

    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(() => {
        loadHeroVideo();
      });
      timeoutId = setTimeout(loadHeroVideo, 800);
    } else {
      timeoutId = setTimeout(loadHeroVideo, 800);
    }

    const revealVideo = () => setVideoActive(true);
    video.addEventListener("playing", revealVideo);
    video.addEventListener("loadeddata", revealVideo);

    return () => {
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      video.removeEventListener("playing", revealVideo);
      video.removeEventListener("loadeddata", revealVideo);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-black">
      {/* Premium dark gradient placeholder visible immediately */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-[#110e1a] via-[#04020a] to-black"
        style={{ opacity: 0.9 }}
      />
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/opengraph.jpg"
        className="w-full h-full object-cover transition-opacity duration-[1500ms]"
        style={{ opacity: videoActive ? 0.75 : 0 }}
      />
      {/* Light vignette — keeps text legible without masking the video */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.45) 100%)",
        }}
      />
      {/* Bottom fade so lower sections don't clash with the video */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{ background: "linear-gradient(to bottom, transparent, #000)" }}
      />
    </div>
  );
}
