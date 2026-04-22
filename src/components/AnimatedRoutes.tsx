import React, { useRef, useEffect, useState, useCallback } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import styled, { keyframes, css } from "styled-components";

/* ── Determine transition direction ─────────────────── */
const TAB_ORDER = ["/", "/modules", "/reading", "/activity", "/profile"];

function getTabIndex(path: string) {
  const idx = TAB_ORDER.indexOf(path);
  return idx >= 0 ? idx : -1;
}

function isSubPage(path: string) {
  // Module sub-pages like /modules/merits
  return path.startsWith("/modules/") && path !== "/modules";
}

type Direction = "left" | "right" | "push" | "pop" | "none";

function getDirection(from: string, to: string): Direction {
  if (from === to) return "none";

  // Navigating into a sub-page → push (slide from right)
  if (isSubPage(to) && !isSubPage(from)) return "push";
  // Navigating out of a sub-page → pop (slide from left)
  if (isSubPage(from) && !isSubPage(to)) return "pop";

  // Tab-to-tab transitions
  const fromIdx = getTabIndex(from);
  const toIdx = getTabIndex(to);
  if (fromIdx >= 0 && toIdx >= 0) {
    return toIdx > fromIdx ? "left" : "right";
  }

  return "push";
}

/* ── Animations ─────────────────────────────────────── */
const slideInRight = keyframes`from { transform: translateX(100%); } to { transform: translateX(0); }`;
const slideOutLeft = keyframes`from { transform: translateX(0); } to { transform: translateX(-30%); }`;
const slideInLeft = keyframes`from { transform: translateX(-100%); } to { transform: translateX(0); }`;
const slideOutRight = keyframes`from { transform: translateX(0); } to { transform: translateX(30%); }`;

// Tab swipe animations (faster, less distance)
const tabSlideInRight = keyframes`from { transform: translateX(40%); opacity: 0.5; } to { transform: translateX(0); opacity: 1; }`;
const tabSlideInLeft = keyframes`from { transform: translateX(-40%); opacity: 0.5; } to { transform: translateX(0); opacity: 1; }`;

const fadeIn = keyframes`from { opacity: 0; } to { opacity: 1; }`;

const DURATION = "0.28s";
const TAB_DURATION = "0.2s";

const Page = styled.div<{ $anim: string; $duration: string }>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  will-change: transform, opacity;
  animation: ${(p) => p.$anim} ${(p) => p.$duration} ease-out both;
`;

const Container = styled.div`
  position: relative;
  flex: 1;
  overflow: hidden;
  min-height: 0;
`;

export default function AnimatedRoutes() {
  const location = useLocation();
  const outlet = useOutlet();
  const prevPath = useRef(location.pathname);
  const [pages, setPages] = useState<{ key: string; element: React.ReactNode; anim: string; duration: string }[]>([
    { key: location.pathname, element: outlet, anim: fadeIn.getName(), duration: "0.15s" },
  ]);

  const handleAnimEnd = useCallback((key: string) => {
    setPages((prev) => {
      // Keep only the latest page
      if (prev.length > 1) {
        return prev.filter((_, i) => i === prev.length - 1);
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    const from = prevPath.current;
    const to = location.pathname;
    prevPath.current = to;

    if (from === to) return;

    const dir = getDirection(from, to);

    let enterAnim: string;
    let duration: string;

    switch (dir) {
      case "push":
        enterAnim = slideInRight.getName();
        duration = DURATION;
        break;
      case "pop":
        enterAnim = slideInLeft.getName();
        duration = DURATION;
        break;
      case "left":
        enterAnim = tabSlideInRight.getName();
        duration = TAB_DURATION;
        break;
      case "right":
        enterAnim = tabSlideInLeft.getName();
        duration = TAB_DURATION;
        break;
      default:
        enterAnim = fadeIn.getName();
        duration = "0.15s";
    }

    setPages([{ key: to, element: outlet, anim: enterAnim, duration }]);
  }, [location.pathname, outlet]);

  return (
    <Container>
      {pages.map((p) => (
        <Page key={p.key} $anim={p.anim} $duration={p.duration} onAnimationEnd={() => handleAnimEnd(p.key)}>
          {p.element}
        </Page>
      ))}
    </Container>
  );
}
