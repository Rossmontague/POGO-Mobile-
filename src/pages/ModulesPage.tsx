import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import { useUser, canAccessModule } from "../context/UserContext";

const Scroll = styled.div`flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;`;
const Pad = styled.div`padding: 16px 16px 24px;`;
const SectionTitle = styled.div`
  font-size: 11px; font-weight: 800; color: #b0b4c0;
  text-transform: uppercase; letter-spacing: 0.08em;
  margin-bottom: 12px; margin-top: 6px; padding-left: 4px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 22px;
`;
const ModuleCard = styled.div<{ $glowColor?: string }>`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.55);
  border-radius: 20px;
  padding: 18px 10px 14px;
  display: flex; flex-direction: column; align-items: center; gap: 10px;
  cursor: pointer; -webkit-tap-highlight-color: transparent;
  transition: all 0.2s cubic-bezier(.4,0,.2,1);
  animation: fadeUp 0.35s ease both;
  &:active {
    transform: scale(0.94);
    background: rgba(255,255,255,.95);
    ${(p) => p.$glowColor && `box-shadow: 0 8px 28px ${p.$glowColor}25;`}
  }
`;
const IconWrap = styled.div<{ $bg: string; $shadow?: string }>`
  width: 54px; height: 54px; border-radius: 16px;
  background: ${(p) => p.$bg};
  display: flex; align-items: center; justify-content: center;
  font-size: 26px;
  ${(p) => p.$shadow && `box-shadow: 0 4px 14px ${p.$shadow};`}
`;
const ModLabel = styled.div`font-size: 11px; font-weight: 700; color: #374151; text-align: center; line-height: 1.3; letter-spacing: -0.01em;`;

const EmptyMsg = styled.div`
  text-align: center; padding: 32px 20px; color: #b0b4c0;
  font-size: 13px; font-weight: 500;
`;

interface ModuleItem {
  icon: string; label: string; path: string; bg: string; id: string; glow: string;
}

const ALL_MODULES: { section: string; items: ModuleItem[] }[] = [
  {
    section: "Core",
    items: [
      { icon: "\u{1F4CA}", label: "Dashboard", path: "/modules/dashboard", bg: "#e6faf9", id: "dashboard", glow: "#00b5ad" },
      { icon: "\u{1F4CB}", label: "Timeline", path: "/modules/timeline", bg: "#eff1ff", id: "timeline", glow: "#3b82f6" },
      { icon: "\u{1F441}", label: "Observations", path: "/modules/observations", bg: "#fff7ed", id: "observations", glow: "#f97316" },
      { icon: "\u{1F393}", label: "Curriculum", path: "/modules/curriculum", bg: "#fef0f5", id: "curriculum", glow: "#e74c8b" },
      { icon: "\u2705", label: "Assessment", path: "/modules/assessment", bg: "#ecfdf5", id: "assessment", glow: "#10b981" },
      { icon: "\u{1F4D6}", label: "Reading\nRecord", path: "/reading", bg: "#e6faf9", id: "reading", glow: "#00b5ad" },
    ],
  },
  {
    section: "Engagement",
    items: [
      { icon: "\u{1F4C5}", label: "Parents'\nEvening", path: "/modules/parents-evening", bg: "#fef0f5", id: "parents-evening", glow: "#e74c8b" },
      { icon: "\u2B50", label: "Merits", path: "/modules/merits", bg: "#fff7ed", id: "merits", glow: "#f97316" },
      { icon: "\u{1F4E2}", label: "Feed", path: "/modules/feed", bg: "#eff1ff", id: "feed", glow: "#3b82f6" },
      { icon: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}", label: "Parent\nPortal", path: "/modules/parent-portal", bg: "#ecfdf5", id: "parent-portal", glow: "#10b981" },
      { icon: "\u26BD", label: "After School\nClubs", path: "/modules/clubs", bg: "#fff7ed", id: "clubs", glow: "#f97316" },
      { icon: "\u{1F6B6}", label: "Pupil\nCollection", path: "/modules/pupil-collection", bg: "#fef0f5", id: "pupil-collection", glow: "#e74c8b" },
    ],
  },
  {
    section: "Admin",
    items: [
      { icon: "\u{1F4B0}", label: "Finance", path: "/modules/finance", bg: "#ecfdf5", id: "finance", glow: "#10b981" },
      { icon: "\u{1F4DA}", label: "LMS", path: "/modules/lms", bg: "#eff1ff", id: "lms", glow: "#3b82f6" },
      { icon: "\u{1F3E2}", label: "MAT\nDashboard", path: "/modules/mat-dashboard", bg: "#fff7ed", id: "mat-dashboard", glow: "#f97316" },
      { icon: "\u{1F3DB}", label: "Governance", path: "/modules/governance", bg: "#fef0f5", id: "governance", glow: "#e74c8b" },
      { icon: "\u{1F6E1}\uFE0F", label: "Compliance\nHub", path: "/Compliance Hub.html", bg: "#e8f5f2", id: "compliance", glow: "#0d7377" },
      { icon: "\u{1F4C4}", label: "Reports", path: "/modules/reports", bg: "#eff1ff", id: "reports", glow: "#3b82f6" },
      { icon: "\u2699\uFE0F", label: "Settings", path: "/modules/settings", bg: "#f3f4f8", id: "settings", glow: "#6b7280" },
    ],
  },
];

export default function ModulesPage() {
  const navigate = useNavigate();
  const { role } = useUser();

  return (
    <>
      <AppHeader title="Modules" showLogo />
      <Scroll>
        <Pad>
          {ALL_MODULES.map((section) => {
            const visible = section.items.filter((m) => canAccessModule(role, m.id));
            if (visible.length === 0) return null;
            return (
              <React.Fragment key={section.section}>
                <SectionTitle>{section.section}</SectionTitle>
                <Grid>
                  {visible.map((m, i) => (
                    <ModuleCard key={m.path} $glowColor={m.glow} style={{ animationDelay: `${i * 0.04}s` }} onClick={() => m.path.endsWith('.html') ? (window.location.href = m.path) : navigate(m.path)}>
                      <IconWrap $bg={m.bg} $shadow={`${m.glow}20`}>{m.icon}</IconWrap>
                      <ModLabel>{m.label}</ModLabel>
                    </ModuleCard>
                  ))}
                </Grid>
              </React.Fragment>
            );
          })}
          {role === "pupil" && (
            <EmptyMsg>Only modules available to pupils are shown. Ask your teacher for help!</EmptyMsg>
          )}
        </Pad>
      </Scroll>
    </>
  );
}
