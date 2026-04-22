import React, { useRef, useState, useCallback } from "react";
import styled, { keyframes } from "styled-components";

const THRESHOLD = 70;
const MAX_PULL = 120;

const spin = keyframes`from { transform: rotate(0deg); } to { transform: rotate(360deg); }`;

const Wrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  min-height: 0;
`;

const Indicator = styled.div<{ $y: number; $refreshing: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${(p) => p.$y}px;
  overflow: hidden;
  z-index: 10;
  transition: ${(p) => (p.$refreshing ? "none" : "height 0.25s ease-out")};
`;

const Spinner = styled.div<{ $progress: number; $refreshing: boolean }>`
  width: 28px;
  height: 28px;
  border: 3px solid #e5e7eb;
  border-top-color: ${(p) => p.theme.colors.primary};
  border-radius: 50%;
  opacity: ${(p) => Math.min(p.$progress, 1)};
  transform: rotate(${(p) => p.$progress * 360}deg);
  ${(p) => p.$refreshing && `animation: ${spin} 0.7s linear infinite;`}
`;

const ScrollArea = styled.div<{ $offset: number; $transitioning: boolean }>`
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  transform: translateY(${(p) => p.$offset}px);
  transition: ${(p) => (p.$transitioning ? "transform 0.25s ease-out" : "none")};
`;

interface Props {
  onRefresh?: () => Promise<void>;
  children: React.ReactNode;
}

export default function PullToRefresh({ onRefresh, children }: Props) {
  const [pullY, setPullY] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const touchStartY = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const pulling = useRef(false);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (refreshing) return;
    const scrollTop = scrollRef.current?.scrollTop || 0;
    if (scrollTop <= 0) {
      touchStartY.current = e.touches[0].clientY;
      pulling.current = true;
    }
  }, [refreshing]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!pulling.current || refreshing) return;
    const scrollTop = scrollRef.current?.scrollTop || 0;
    if (scrollTop > 0) {
      pulling.current = false;
      setPullY(0);
      return;
    }
    const dy = e.touches[0].clientY - touchStartY.current;
    if (dy > 0) {
      // Rubber-band effect
      const dampened = Math.min(dy * 0.45, MAX_PULL);
      setPullY(dampened);
    }
  }, [refreshing]);

  const onTouchEnd = useCallback(async () => {
    if (!pulling.current) return;
    pulling.current = false;

    if (pullY >= THRESHOLD && onRefresh) {
      setRefreshing(true);
      setPullY(50);
      try {
        await onRefresh();
      } catch {}
      setRefreshing(false);
    }

    setTransitioning(true);
    setPullY(0);
    setTimeout(() => setTransitioning(false), 260);
  }, [pullY, onRefresh]);

  const progress = Math.min(pullY / THRESHOLD, 1);

  return (
    <Wrapper>
      <Indicator $y={pullY} $refreshing={refreshing}>
        <Spinner $progress={progress} $refreshing={refreshing} />
      </Indicator>
      <ScrollArea
        ref={scrollRef}
        $offset={pullY}
        $transitioning={transitioning}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {children}
      </ScrollArea>
    </Wrapper>
  );
}
