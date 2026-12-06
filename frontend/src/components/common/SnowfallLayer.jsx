import { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

/**
 * SnowfallLayer
 * ─────────────────────────────────────────────────────────────────────────────
 * Site-wide decorative snowfall, mounted once in App.jsx — outside the router —
 * so route changes and re-renders never create a second instance.
 *
 * Layering: a fixed, full-viewport wrapper sits at z-index 0, above the page
 * background but below the content (`.site-canvas` is raised to z-index 1 in
 * tokens.css). The wrapper and its canvas are `pointer-events: none`, so clicks,
 * scrolling, dropdowns and forms are untouched, and a fixed layer can never
 * introduce a scroll bar.
 *
 * Accessibility: visitors who prefer reduced motion get nothing at all — the
 * canvas is never created, so no animation frame ever runs.
 *
 * Theme: the snowflake colour follows the live theme (the `data-theme`
 * attribute, or the rendered page background) and is re-evaluated when the
 * theme or the OS colour scheme changes.
 */

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const SNOW_DARK = "#ffffff"; // dark mode: pure white, like a real night snowfall
const SNOW_LIGHT = "#c8d6e5"; // light mode: subtle light blue-grey

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION).matches;
}

/** Whether the page is currently rendering on a dark surface. */
function resolveIsDark() {
  if (typeof window === "undefined") return true;

  const theme = document.documentElement.getAttribute("data-theme");
  if (theme === "dark") return true;
  if (theme === "light") return false;

  // No explicit theme attribute: infer it from the rendered body background.
  const background = window.getComputedStyle(document.body).backgroundColor;
  const parts = background.match(/rgba?\(([^)]+)\)/);
  if (parts) {
    const [r, g, b, a = 1] = parts[1].split(",").map((value) => parseFloat(value));
    if (Number.isFinite(r) && a > 0) {
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return luminance < 0.5;
    }
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function SnowfallLayer() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  const [isDark, setIsDark] = useState(resolveIsDark);

  // Follow the reduced-motion preference while the app is open.
  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const sync = (event) => setReduced(event.matches);
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Keep the snowflake colour in sync with the theme. Runs once after mount
  // (in case styles finished applying after first paint) and then on every
  // data-theme / class change or OS colour-scheme change.
  useEffect(() => {
    const sync = () => setIsDark(resolveIsDark());
    sync();

    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", sync);

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    return () => {
      scheme.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  if (reduced) return null;

  return (
    <div className="snowfall-layer" aria-hidden="true">
      <Snowfall
        color={isDark ? SNOW_DARK : SNOW_LIGHT}
        snowflakeCount={90}
        radius={[0.6, 2.4]}
        speed={[0.6, 2.6]}
        wind={[-0.4, 1.2]}
        changeFrequency={200}
      />
    </div>
  );
}
