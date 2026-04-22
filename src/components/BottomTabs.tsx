import React from "react";
import styled, { keyframes } from "styled-components";
import { useLocation, useNavigate } from "react-router-dom";
import { hapticTap } from "../services/nativeSetup";

const Bar = styled.nav`
  display: flex;
  align-items: stretch;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border-top: 1px solid rgba(255, 255, 255, 0.5);
  padding-bottom: var(--sab);
  flex-shrink: 0;
  position: relative;
  z-index: 50;
`;
const TabBtn = styled.button<{ $active: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 8px 0 7px;
  border: none;
  background: transparent;
  cursor: pointer;
  position: relative;
  -webkit-tap-highlight-color: transparent;
  transition: all 0.25s cubic-bezier(.4,0,.2,1);
  color: ${(p) => (p.$active ? p.theme.colors.primary : "#b0b4c0")};
  transform: ${(p) => (p.$active ? "scale(1)" : "scale(0.95)")};
  &:active { transform: scale(0.88); }
`;
const IconWrap = styled.div<{ $active: boolean }>`
  width: 42px;
  height: 30px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  line-height: 1;
  transition: all 0.3s cubic-bezier(.4,0,.2,1);
  background: ${(p) => (p.$active ? `${p.theme.colors.primary}14` : "transparent")};
  ${(p) => p.$active && `box-shadow: 0 0 12px ${p.theme.colors.primary}20;`}
`;
const TabLabel = styled.span<{ $active: boolean }>`
  font-size: 10px;
  font-weight: ${(p) => (p.$active ? 700 : 500)};
  letter-spacing: ${(p) => (p.$active ? "0.02em" : "0")};
  transition: all 0.2s;
`;

const TABS = [
  { icon: "\u{1F3E0}", label: "Home", path: "/" },
  { icon: "\u{1F4DA}", label: "Modules", path: "/modules" },
  { icon: "\u{1F4D6}", label: "Reading", path: "/reading" },
  { icon: "\u{1F514}", label: "Activity", path: "/activity" },
  { icon: "\u{1F464}", label: "Profile", path: "/profile" },
];

export default function BottomTabs() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  return (
    <Bar>
      {TABS.map((t) => {
        const active = isActive(t.path);
        return (
          <TabBtn key={t.path} $active={active} onClick={() => { hapticTap(); navigate(t.path); }}>
            <IconWrap $active={active}>{t.icon}</IconWrap>
            <TabLabel $active={active}>{t.label}</TabLabel>
          </TabBtn>
        );
      })}
    </Bar>
  );
}
