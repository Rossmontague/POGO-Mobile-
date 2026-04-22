import React, { useState, useCallback } from "react";
import styled from "styled-components";
import AppHeader from "../components/AppHeader";
import PullToRefresh from "../components/PullToRefresh";
import { useUser, isStaff } from "../context/UserContext";

const Pad = styled.div`padding: 16px 16px 24px;`;

const FilterRow = styled.div`display: flex; gap: 8px; margin-bottom: 16px; overflow-x: auto; -webkit-overflow-scrolling: touch; padding-bottom: 2px;`;
const Chip = styled.button<{ $active: boolean }>`
  padding: 8px 18px; border-radius: 999px;
  border: 1.5px solid ${(p) => (p.$active ? p.theme.colors.primary : "rgba(0,0,0,.06)")};
  background: ${(p) => (p.$active ? p.theme.colors.primary : "rgba(255,255,255,.7)")};
  backdrop-filter: blur(8px);
  color: ${(p) => (p.$active ? "#fff" : "#6b7280")};
  font-size: 12px; font-weight: 700; white-space: nowrap; cursor: pointer; font-family: inherit;
  transition: all 0.2s;
  ${(p) => p.$active && `box-shadow: 0 3px 12px ${p.theme.colors.primary}25;`}
  &:active { transform: scale(0.95); }
`;

const Card = styled.div`
  background: rgba(255,255,255,.8); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px; padding: 15px 16px; margin-bottom: 8px;
  display: flex; gap: 12px;
  animation: fadeUp 0.35s ease both;
`;
const Avi = styled.div<{ $bg: string }>`
  width: 42px; height: 42px; border-radius: 13px;
  background: ${(p) => p.$bg}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 13px; flex-shrink: 0;
  box-shadow: 0 3px 10px ${(p) => p.$bg}30;
`;
const Body = styled.div`flex: 1; min-width: 0;`;
const Title = styled.div`font-size: 13px; font-weight: 700; color: #0d0d1a;`;
const Desc = styled.div`font-size: 12px; color: #6b7280; margin-top: 3px; line-height: 1.45;`;
const Meta = styled.div`font-size: 10px; color: #b0b4c0; margin-top: 7px; display: flex; gap: 12px; font-weight: 600;`;
const TypeBadge = styled.span<{ $color: string }>`
  padding: 1px 8px; border-radius: 999px;
  background: ${(p) => p.$color}10; color: ${(p) => p.$color};
  font-weight: 700;
`;

interface Activity { initials: string; bg: string; name: string; desc: string; time: string; type: string; typeColor: string; }

const STAFF_ACTIVITIES: Activity[] = [
  { initials: "EJ", bg: "#00b5ad", name: "Emily Jones", desc: "Read \"Charlotte's Web\" \u2014 Chapter 5, 15 pages logged by parent", time: "2m ago", type: "Reading", typeColor: "#00b5ad" },
  { initials: "SR", bg: "#e74c8b", name: "Sophie Roberts", desc: "Awarded Gold Merit for excellent creative writing", time: "15m ago", type: "Merits", typeColor: "#f97316" },
  { initials: "TW", bg: "#f97316", name: "Tom Williams", desc: "Completed phonics assessment \u2014 Stage 4 achieved", time: "22m ago", type: "Assessment", typeColor: "#10b981" },
  { initials: "JB", bg: "#3b82f6", name: "Jack Brown", desc: "Observation logged \u2014 developing fine motor skills", time: "35m ago", type: "Observations", typeColor: "#8b5cf6" },
  { initials: "MK", bg: "#10b981", name: "Mia King", desc: "Read \"The BFG\" \u2014 20 pages with parent comment", time: "1h ago", type: "Reading", typeColor: "#00b5ad" },
  { initials: "LH", bg: "#8b5cf6", name: "Liam Harris", desc: "Silver Merit earned \u2014 consistent homework completion", time: "1h ago", type: "Merits", typeColor: "#f97316" },
  { initials: "OP", bg: "#00b5ad", name: "Olivia Parker", desc: "Read \"Matilda\" \u2014 finished book, parent rated 5 stars", time: "2h ago", type: "Reading", typeColor: "#00b5ad" },
];

const PUPIL_ACTIVITIES: Activity[] = [
  { initials: "EJ", bg: "#00b5ad", name: "You", desc: "Read \"Charlotte's Web\" \u2014 15 pages logged", time: "Today", type: "Reading", typeColor: "#00b5ad" },
  { initials: "\u2B50", bg: "#f97316", name: "Merit Earned", desc: "Gold Merit \u2014 Helping a classmate", time: "Yesterday", type: "Merits", typeColor: "#f97316" },
  { initials: "\u{1F4DA}", bg: "#10b981", name: "Book Finished", desc: "Completed \"The BFG\" by Roald Dahl", time: "Friday", type: "Reading", typeColor: "#00b5ad" },
  { initials: "\u2705", bg: "#3b82f6", name: "Assessment", desc: "Phonics check \u2014 Stage 3 passed!", time: "Thursday", type: "Assessment", typeColor: "#10b981" },
  { initials: "\u2B50", bg: "#f97316", name: "Merit Earned", desc: "Silver Merit \u2014 Excellent maths work", time: "Wednesday", type: "Merits", typeColor: "#f97316" },
];

const PARENT_ACTIVITIES: Activity[] = [
  { initials: "EJ", bg: "#00b5ad", name: "Emily Jones", desc: "Read \"Charlotte's Web\" \u2014 15 pages logged by you", time: "2m ago", type: "Reading", typeColor: "#00b5ad" },
  { initials: "SM", bg: "#e74c8b", name: "Mrs Mitchell", desc: "New comment on Emily's reading log", time: "1h ago", type: "Reading", typeColor: "#00b5ad" },
  { initials: "\u2B50", bg: "#f97316", name: "Emily earned a merit", desc: "Gold \u2014 Helping a classmate", time: "Yesterday", type: "Merits", typeColor: "#f97316" },
  { initials: "OP", bg: "#00b5ad", name: "School", desc: "Parents' Evening slots now open for booking", time: "2 days ago", type: "School", typeColor: "#3b82f6" },
  { initials: "TJ", bg: "#8b5cf6", name: "Tom Jones", desc: "Read \"Room on the Broom\" \u2014 whole book finished!", time: "3 days ago", type: "Reading", typeColor: "#00b5ad" },
];

export default function ActivityPage() {
  const { role } = useUser();
  const [filter, setFilter] = useState("All");
  const handleRefresh = useCallback(() => new Promise<void>((r) => setTimeout(r, 1200)), []);

  const activities = role === "pupil" ? PUPIL_ACTIVITIES : role === "parent" ? PARENT_ACTIVITIES : STAFF_ACTIVITIES;
  const filters = role === "pupil" ? ["All", "Reading", "Merits", "Assessment"]
    : role === "parent" ? ["All", "Reading", "Merits", "School"]
    : ["All", "Reading", "Merits", "Assessment", "Observations"];

  const filtered = filter === "All" ? activities : activities.filter((a) => a.type === filter);

  return (
    <>
      <AppHeader title="Activity" showLogo />
      <PullToRefresh onRefresh={handleRefresh}>
        <Pad>
          <FilterRow>
            {filters.map((f) => (
              <Chip key={f} $active={filter === f} onClick={() => setFilter(f)}>{f}</Chip>
            ))}
          </FilterRow>
          {filtered.map((a, i) => (
            <Card key={i} style={{ animationDelay: `${i * 0.04}s` }}>
              <Avi $bg={a.bg}>{a.initials}</Avi>
              <Body>
                <Title>{a.name}</Title>
                <Desc>{a.desc}</Desc>
                <Meta>
                  <span>{a.time}</span>
                  <TypeBadge $color={a.typeColor}>{a.type}</TypeBadge>
                </Meta>
              </Body>
            </Card>
          ))}
        </Pad>
      </PullToRefresh>
    </>
  );
}
