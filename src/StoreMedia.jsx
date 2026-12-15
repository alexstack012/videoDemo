import React, { useEffect, useRef, useState } from "react";

export function AmbientVideo({ clip, className }) {
  return (
    <video
      data-clip={clip}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={"./media/" + clip + "-poster.webp"}
      aria-hidden="true"
    />
  );
}

export const preferStill = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  Boolean(navigator.connection?.saveData);

export function usePlayback(enabled, slide) {
  const retry = useRef(null);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const videos = [...document.querySelectorAll("video[data-clip]")];
    const ratios = new Map(),
      failed = new Set(),
      wanted = new Set();
    const mobile = matchMedia("(max-width: 760px)");
    let active = true;
    function update() {
      const eligible = videos.filter(
        (v) => enabled && !document.hidden && ratios.get(v) >= 0.35,
      );
      const cards = eligible.filter((v) => v.classList.contains("cardVideo"));
      const best = cards.sort((a, b) => ratios.get(b) - ratios.get(a))[0];
      for (const v of videos) {
        const play =
          eligible.includes(v) &&
          (!mobile.matches || !cards.includes(v) || v === best);
        if (!play) {
          wanted.delete(v);
          failed.delete(v);
          v.pause();
          continue;
        }
        if (wanted.has(v)) continue;
        wanted.add(v);
        const path =
          "./media/" +
          v.dataset.clip +
          (mobile.matches ? "-mobile.mp4" : "-loop.mp4");
        if (v.getAttribute("src") !== path) v.src = path;
        v.play().catch((error) => {
          if (!active || !wanted.has(v) || error.name === "AbortError") return;
          failed.add(v);
          v.removeAttribute("src");
          v.load();
          setBlocked(true);
        });
      }
      setBlocked(failed.size > 0);
    }
    retry.current = () => {
      for (const v of failed) wanted.delete(v);
      failed.clear();
      update();
    };
    function resize() {
      wanted.clear();
      update();
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          ratios.set(e.target, e.isIntersecting ? e.intersectionRatio : 0);
        update();
      },
      { threshold: Array.from({ length: 101 }, (_, i) => i / 100) },
    );
    videos.forEach((v) => observer.observe(v));
    mobile.addEventListener("change", resize);
    document.addEventListener("visibilitychange", update);
    return () => {
      active = false;
      observer.disconnect();
      mobile.removeEventListener("change", resize);
      document.removeEventListener("visibilitychange", update);
      videos.forEach((v) => v.pause());
      retry.current = null;
    };
  }, [enabled, slide]);
  return { blocked, retry: () => retry.current?.() };
}
export function ProductPhoto({ sport }) {
  const [alternate, setAlternate] = useState(false);
  const prefix = "./media/" + sport.clip;
  return (
    <button
      className="productPhoto"
      type="button"
      aria-label={"Alternate view of " + sport.product}
      aria-pressed={alternate}
      onClick={() => setAlternate(!alternate)}
    >
      <img
        src={prefix + "-front.webp"}
        alt=""
        loading="lazy"
        width="400"
        height="350"
      />
      <img
        className="alternate"
        src={prefix + "-detail.webp"}
        alt=""
        loading="lazy"
        width="400"
        height="350"
      />
      {sport.badge && <span className="packBadge">{sport.badge}</span>}
    </button>
  );
}
