import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import AppHeader from "../../components/AppHeader";
import { useUser, canAwardMerits, isStaff } from "../../context/UserContext";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Scroll = styled.div`flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;`;
const Pad = styled.div`padding: 16px;`;

const StatsRow = styled.div`display: flex; gap: 10px; margin-bottom: 16px;`;
const Stat = styled.div<{ $accent: string }>`
  flex: 1;
  background: rgba(255,255,255,.75);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 18px;
  padding: 14px;
  text-align: center;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, ${(p) => p.$accent}, ${(p) => p.$accent}88);
  }
`;
const StatNum = styled.div`font-size: 24px; font-weight: 800; color: #0d0d1a;`;
const StatLbl = styled.div`font-size: 10px; color: #b0b4c0; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 2px;`;

const TabRow = styled.div`
  display: flex; gap: 8px; margin-bottom: 14px;
  background: rgba(255,255,255,.4);
  backdrop-filter: blur(8px);
  border-radius: 14px;
  padding: 4px;
`;
const TabBtn = styled.button<{ $active: boolean }>`
  flex: 1; padding: 10px; border-radius: 10px; border: none;
  background: ${(p) => (p.$active ? "#f97316" : "transparent")};
  color: ${(p) => (p.$active ? "#fff" : "#6b7280")};
  font-size: 13px; font-weight: 600; cursor: pointer; font-family: inherit;
  transition: all 0.2s ease;
  ${(p) => p.$active && "box-shadow: 0 4px 16px rgba(249,115,22,.30);"}
`;

const MeritCard = styled.div`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px;
  padding: 14px 16px;
  margin-bottom: 10px;
  display: flex; align-items: center; gap: 12px;
  animation: ${fadeUp} 0.35s ease both;
`;
const Avi = styled.div<{ $bg: string }>`
  width: 42px; height: 42px; border-radius: 13px;
  background: ${(p) => p.$bg}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 13px; flex-shrink: 0;
  box-shadow: 0 3px 10px ${(p) => p.$bg}30;
`;
const Info = styled.div`flex: 1; min-width: 0;`;
const Name = styled.div`font-size: 14px; font-weight: 700; color: #0d0d1a;`;
const Reason = styled.div`font-size: 12px; color: #6b7280; margin-top: 1px; font-weight: 500;`;
const MeritBadge = styled.div<{ $type: string }>`
  padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700;
  ${(p) => p.$type === "gold" && "background: #fef3c7; color: #d97706;"}
  ${(p) => p.$type === "silver" && "background: #f3f4f6; color: #6b7280;"}
  ${(p) => p.$type === "bronze" && "background: #fed7aa; color: #c2410c;"}
`;

const Fab = styled.button`
  position: absolute; bottom: 16px; right: 16px;
  width: 56px; height: 56px; border-radius: 18px; border: none;
  background: linear-gradient(135deg, #f97316, #f59e0b);
  color: #fff; font-size: 28px; font-weight: 300;
  box-shadow: 0 6px 24px rgba(249,115,22,.30);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  &:active { transform: scale(0.95); }
`;

/* ── Leaderboard ──────────────────────────────────── */
const LeaderRow = styled.div<{ $rank: number }>`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px;
  padding: 12px 16px;
  margin-bottom: 8px;
  display: flex; align-items: center; gap: 12px;
  animation: ${fadeUp} 0.35s ease both;
  ${(p) => p.$rank === 1 && "border: 1.5px solid #fbbf24;"}
  ${(p) => p.$rank === 2 && "border: 1.5px solid #d1d5db;"}
  ${(p) => p.$rank === 3 && "border: 1.5px solid #f97316;"}
`;
const Rank = styled.div<{ $rank: number }>`
  width: 28px; height: 28px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 13px;
  ${(p) => p.$rank === 1 && "background: #fef3c7; color: #d97706;"}
  ${(p) => p.$rank === 2 && "background: #f3f4f6; color: #6b7280;"}
  ${(p) => p.$rank === 3 && "background: #fed7aa; color: #c2410c;"}
  ${(p) => p.$rank > 3 && "background: #f9fafb; color: #b0b4c0;"}
`;
const LBName = styled.div`flex: 1; font-size: 14px; font-weight: 700; color: #0d0d1a;`;
const LBScore = styled.div`font-size: 18px; font-weight: 800; color: #0d0d1a;`;

const STAFF_MERITS = [
  { initials: "SR", bg: "#e74c8b", name: "Sophie Roberts", reason: "Excellent creative writing", type: "gold" },
  { initials: "LH", bg: "#8b5cf6", name: "Liam Harris", reason: "Consistent homework completion", type: "silver" },
  { initials: "EJ", bg: "#00b5ad", name: "Emily Jones", reason: "Helping a classmate", type: "gold" },
  { initials: "TW", bg: "#f97316", name: "Tom Williams", reason: "Great effort in maths", type: "bronze" },
  { initials: "MK", bg: "#22c55e", name: "Mia King", reason: "Outstanding presentation", type: "gold" },
];

const PUPIL_MERITS = [
  { initials: "\u2B50", bg: "#d97706", name: "Gold Merit", reason: "Helping a classmate", type: "gold" },
  { initials: "\u2B50", bg: "#9ca3af", name: "Silver Merit", reason: "Excellent maths work", type: "silver" },
  { initials: "\u2B50", bg: "#d97706", name: "Gold Merit", reason: "Reading 20 books this term", type: "gold" },
  { initials: "\u2B50", bg: "#c2410c", name: "Bronze Merit", reason: "Neat handwriting", type: "bronze" },
  { initials: "\u2B50", bg: "#d97706", name: "Gold Merit", reason: "Outstanding science project", type: "gold" },
];

const LEADERBOARD = [
  { name: "Sophie Roberts", initials: "SR", bg: "#e74c8b", score: 42 },
  { name: "Liam Harris", initials: "LH", bg: "#8b5cf6", score: 38 },
  { name: "Emily Jones", initials: "EJ", bg: "#00b5ad", score: 31 },
  { name: "Mia King", initials: "MK", bg: "#22c55e", score: 28 },
  { name: "Tom Williams", initials: "TW", bg: "#f97316", score: 24 },
  { name: "Jack Brown", initials: "JB", bg: "#3b82f6", score: 19 },
];

export default function MeritsPage() {
  const { role } = useUser();
  const [tab, setTab] = useState<"recent" | "leaderboard">("recent");
  const merits = isStaff(role) ? STAFF_MERITS : PUPIL_MERITS;

  return (
    <>
      <AppHeader title={role === "pupil" ? "My Merits" : role === "parent" ? "Child's Merits" : "Merits"} showBack />
      <Scroll style={{ position: "relative" }}>
        <Pad>
          <StatsRow>
            {(role === "pupil" || role === "parent") ? (
              <>
                <Stat $accent="#d97706"><StatNum>8</StatNum><StatLbl>Total merits</StatLbl></Stat>
                <Stat $accent="#f97316"><StatNum>5</StatNum><StatLbl>Gold</StatLbl></Stat>
                <Stat $accent="#9ca3af"><StatNum>2</StatNum><StatLbl>Silver</StatLbl></Stat>
              </>
            ) : (
              <>
                <Stat $accent="#d97706"><StatNum>{role === "super" ? "1,420" : "142"}</StatNum><StatLbl>This week</StatLbl></Stat>
                <Stat $accent="#f97316"><StatNum>{role === "super" ? "380" : "38"}</StatNum><StatLbl>Gold</StatLbl></Stat>
                <Stat $accent="#9ca3af"><StatNum>{role === "super" ? "640" : "64"}</StatNum><StatLbl>Silver</StatLbl></Stat>
              </>
            )}
          </StatsRow>

          <TabRow>
            <TabBtn $active={tab === "recent"} onClick={() => setTab("recent")}>Recent</TabBtn>
            <TabBtn $active={tab === "leaderboard"} onClick={() => setTab("leaderboard")}>Leaderboard</TabBtn>
          </TabRow>

          {tab === "recent" && merits.map((m, i) => (
            <MeritCard key={i} style={{ animationDelay: `${i * 0.06}s` }}>
              <Avi $bg={m.bg}>{m.initials}</Avi>
              <Info>
                <Name>{m.name}</Name>
                <Reason>{"\u2B50"} {m.reason}</Reason>
              </Info>
              <MeritBadge $type={m.type}>{m.type}</MeritBadge>
            </MeritCard>
          ))}

          {tab === "leaderboard" && LEADERBOARD.map((l, i) => (
            <LeaderRow key={i} $rank={i + 1} style={{ animationDelay: `${i * 0.06}s` }}>
              <Rank $rank={i + 1}>{i + 1}</Rank>
              <Avi $bg={l.bg}>{l.initials}</Avi>
              <LBName>{l.name}</LBName>
              <LBScore>{l.score}</LBScore>
            </LeaderRow>
          ))}
        </Pad>
        {canAwardMerits(role) && <Fab>+</Fab>}
      </Scroll>
    </>
  );
}
