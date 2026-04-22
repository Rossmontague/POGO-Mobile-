import React, { useState, useCallback } from "react";
import styled from "styled-components";
import AppHeader, { ActionBtn } from "../components/AppHeader";
import PullToRefresh from "../components/PullToRefresh";
import { useUser, isStaff } from "../context/UserContext";

const Pad = styled.div`padding: 16px 16px 24px;`;

const StatsRow = styled.div`display: flex; gap: 10px; margin-bottom: 18px;`;
const Stat = styled.div<{ $accent: string }>`
  flex: 1; background: rgba(255,255,255,.75); backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 18px; padding: 16px 14px; text-align: center;
  position: relative; overflow: hidden;
  animation: fadeUp 0.4s ease both;
  &::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, ${(p) => p.$accent}, ${(p) => p.$accent}60); }
`;
const StatNum = styled.div`font-size: 26px; font-weight: 800; color: #0d0d1a; letter-spacing: -0.03em; font-variant-numeric: tabular-nums;`;
const StatLbl = styled.div`font-size: 10px; color: #9ca3af; font-weight: 600; text-transform: uppercase; margin-top: 3px; letter-spacing: 0.04em;`;

const TabRow = styled.div`display: flex; gap: 8px; margin-bottom: 16px;`;
const TabBtn = styled.button<{ $active: boolean }>`
  flex: 1; padding: 11px; border-radius: 14px;
  border: 1.5px solid ${(p) => (p.$active ? p.theme.colors.primary : "rgba(0,0,0,.06)")};
  background: ${(p) => (p.$active ? p.theme.colors.primary : "rgba(255,255,255,.7)")};
  backdrop-filter: blur(8px);
  color: ${(p) => (p.$active ? "#fff" : "#6b7280")};
  font-size: 13px; font-weight: 700; cursor: pointer; font-family: inherit;
  transition: all 0.2s;
  ${(p) => p.$active && `box-shadow: 0 4px 16px ${p.theme.colors.primary}30;`}
`;

const PupilCard = styled.div`
  background: rgba(255,255,255,.8); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px; padding: 14px 16px; margin-bottom: 8px;
  display: flex; align-items: center; gap: 12px;
  cursor: pointer; transition: all 0.15s;
  animation: fadeUp 0.35s ease both;
  &:active { transform: scale(0.98); background: rgba(255,255,255,.95); }
`;
const Avi = styled.div<{ $bg: string }>`
  width: 44px; height: 44px; border-radius: 14px;
  background: ${(p) => p.$bg}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 13px; flex-shrink: 0;
  box-shadow: 0 3px 10px ${(p) => p.$bg}30;
`;
const Info = styled.div`flex: 1; min-width: 0;`;
const Name = styled.div`font-size: 14px; font-weight: 700; color: #0d0d1a;`;
const Book = styled.div`font-size: 12px; color: #6b7280; margin-top: 2px;`;
const ReadCount = styled.div<{ $color: string }>`
  padding: 5px 12px; border-radius: 999px;
  background: ${(p) => p.$color}12; color: ${(p) => p.$color};
  font-size: 13px; font-weight: 800; flex-shrink: 0;
`;

const FabWrap = styled.div`
  position: absolute; bottom: 16px; right: 16px; z-index: 20; pointer-events: none;
  & > * { pointer-events: auto; }
`;
const Fab = styled.button`
  width: 58px; height: 58px; border-radius: 18px; border: none;
  background: linear-gradient(135deg, ${(p) => p.theme.colors.primary}, ${(p) => p.theme.colors.primaryDark});
  color: #fff; font-size: 28px; font-weight: 300;
  box-shadow: 0 6px 24px rgba(0,181,173,.35);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  transition: all 0.15s;
  &:active { transform: scale(0.92); }
`;

const LogEntry = styled.div`
  background: rgba(255,255,255,.8); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px; padding: 16px; margin-bottom: 10px;
  animation: fadeUp 0.35s ease both;
`;
const LogTitle = styled.div`font-size: 15px; font-weight: 800; color: #0d0d1a; letter-spacing: -0.01em;`;
const LogMeta = styled.div`font-size: 12px; color: #6b7280; margin-top: 4px; line-height: 1.4;`;
const LogDate = styled.div`font-size: 11px; color: #b0b4c0; margin-top: 6px; font-weight: 600;`;
const CommentBox = styled.div`
  margin-top: 10px; padding: 12px 14px; border-radius: 14px;
  background: rgba(0,181,173,.06); border-left: 3px solid #00b5ad;
  font-size: 12px; color: #374151; line-height: 1.5;
`;
const CommentAuthor = styled.span`font-weight: 800; color: #00b5ad;`;

const STAFF_PUPILS = [
  { initials: "EJ", bg: "#00b5ad", name: "Emily Jones", book: "Charlotte's Web", reads: 24, color: "#10b981" },
  { initials: "TW", bg: "#f97316", name: "Tom Williams", book: "The BFG", reads: 18, color: "#10b981" },
  { initials: "SR", bg: "#e74c8b", name: "Sophie Roberts", book: "Matilda", reads: 31, color: "#10b981" },
  { initials: "JB", bg: "#3b82f6", name: "Jack Brown", book: "Diary of a Wimpy Kid", reads: 8, color: "#f59e0b" },
  { initials: "MK", bg: "#10b981", name: "Mia King", book: "The Gruffalo", reads: 15, color: "#10b981" },
  { initials: "LH", bg: "#8b5cf6", name: "Liam Harris", book: "Harry Potter", reads: 42, color: "#10b981" },
  { initials: "OP", bg: "#00b5ad", name: "Olivia Parker", book: "Goodnight Mister Tom", reads: 5, color: "#ef4444" },
  { initials: "DT", bg: "#f97316", name: "Daniel Taylor", book: "War Horse", reads: 11, color: "#f59e0b" },
];

const MY_READING_LOG = [
  { title: "Charlotte's Web", pages: "Chapter 5 — pages 45-60", date: "Today, 7:30pm", comment: { author: "Mum", text: "Emily really enjoyed this chapter. She read aloud beautifully and could predict what would happen next." } },
  { title: "Charlotte's Web", pages: "Chapter 4 — pages 30-44", date: "Yesterday, 7:15pm", comment: { author: "Mrs Mitchell", text: "Great progress Emily! Keep up the excellent reading." } },
  { title: "Charlotte's Web", pages: "Chapter 3 — pages 18-29", date: "Monday, 7:00pm", comment: null },
  { title: "The BFG", pages: "Finished! 199 pages total", date: "Last Friday", comment: { author: "Dad", text: "Emily absolutely loved this book. She's already asking for the next Roald Dahl!" } },
];

export default function ReadingPage() {
  const { user, role } = useUser();
  const [tab, setTab] = useState<"class" | "log">(isStaff(role) ? "class" : "log");
  const handleRefresh = useCallback(() => new Promise<void>((r) => setTimeout(r, 1200)), []);
  const showClassView = isStaff(role);
  const showPersonalLog = role === "pupil" || role === "parent";

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden", position: "relative" }}>
      <AppHeader
        title={role === "pupil" ? "My Reading" : role === "parent" ? `${user.children?.[0]?.name || "Child"}'s Reading` : "Reading Record"}
        showLogo={!showPersonalLog}
        rightAction={isStaff(role) ? <ActionBtn>{"\u{1F50D}"}</ActionBtn> : undefined}
      />
      <PullToRefresh onRefresh={handleRefresh}>
        <Pad>
          <StatsRow>
            {showPersonalLog ? (
              <>
                <Stat $accent="#00b5ad"><StatNum>24</StatNum><StatLbl>Total reads</StatLbl></Stat>
                <Stat $accent="#10b981"><StatNum>3</StatNum><StatLbl>Books finished</StatLbl></Stat>
                <Stat $accent="#f97316"><StatNum>15</StatNum><StatLbl>Pages today</StatLbl></Stat>
              </>
            ) : (
              <>
                <Stat $accent="#00b5ad"><StatNum>{role === "super" ? "342" : "24"}</StatNum><StatLbl>Pupils</StatLbl></Stat>
                <Stat $accent="#10b981"><StatNum>{role === "super" ? "1,240" : "156"}</StatNum><StatLbl>Reads this week</StatLbl></Stat>
                <Stat $accent="#f97316"><StatNum>{role === "super" ? "87%" : "92%"}</StatNum><StatLbl>On target</StatLbl></Stat>
              </>
            )}
          </StatsRow>

          {showClassView && (
            <TabRow>
              <TabBtn $active={tab === "class"} onClick={() => setTab("class")}>Class View</TabBtn>
              <TabBtn $active={tab === "log"} onClick={() => setTab("log")}>Reading Log</TabBtn>
            </TabRow>
          )}

          {showClassView && tab === "class" && STAFF_PUPILS.map((p, i) => (
            <PupilCard key={i} style={{ animationDelay: `${i * 0.04}s` }}>
              <Avi $bg={p.bg}>{p.initials}</Avi>
              <Info><Name>{p.name}</Name><Book>{"\u{1F4D6}"} {p.book}</Book></Info>
              <ReadCount $color={p.color}>{p.reads}</ReadCount>
            </PupilCard>
          ))}

          {(showClassView && tab === "log" || showPersonalLog) && MY_READING_LOG.map((entry, i) => (
            <LogEntry key={i} style={{ animationDelay: `${i * 0.05}s` }}>
              <LogTitle>{"\u{1F4D6}"} {entry.title}</LogTitle>
              <LogMeta>{entry.pages}</LogMeta>
              <LogDate>{entry.date}</LogDate>
              {entry.comment && (
                <CommentBox>
                  <CommentAuthor>{entry.comment.author}: </CommentAuthor>{entry.comment.text}
                </CommentBox>
              )}
            </LogEntry>
          ))}
        </Pad>
      </PullToRefresh>
      {(role === "parent" || isStaff(role)) && <FabWrap><Fab>+</Fab></FabWrap>}
    </div>
  );
}
