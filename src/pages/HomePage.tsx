import React, { useCallback } from "react";
import styled, { keyframes } from "styled-components";
import { useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import PullToRefresh from "../components/PullToRefresh";
import { useUser, isStaff, canAwardMerits, canAccessModule } from "../context/UserContext";

const Pad = styled.div`padding: 16px 16px 24px;`;

/* ── Hero greeting ────────────────────────────────── */
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;
const Hero = styled.div<{ $color: string }>`
  padding: 24px 22px;
  border-radius: 22px;
  margin-bottom: 18px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, ${(p) => p.$color}, ${(p) => p.$color}bb, #0f0f1e);
  background-size: 200% 200%;
  animation: ${gradientShift} 8s ease infinite;
`;
const HeroBg = styled.div`
  position: absolute; inset: 0;
  background:
    radial-gradient(circle at 80% 20%, rgba(255,255,255,.15) 0%, transparent 50%),
    radial-gradient(circle at 20% 80%, rgba(0,0,0,.15) 0%, transparent 50%);
  pointer-events: none;
`;
const Hi = styled.div`font-size: 26px; font-weight: 800; color: #fff; letter-spacing: -0.03em; position: relative;`;
const Sub = styled.div`font-size: 13px; color: rgba(255,255,255,.7); margin-top: 5px; font-weight: 500; position: relative;`;
const RoleBadge = styled.div`
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 12px; border-radius: 999px;
  background: rgba(255,255,255,.15);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.2);
  color: #fff; font-size: 11px; font-weight: 700;
  margin-top: 12px; position: relative;
`;

/* ── Stats ────────────────────────────────────────── */
const StatsRow = styled.div`display: flex; gap: 10px; margin-bottom: 20px;`;
const StatCard = styled.div<{ $accent: string }>`
  flex: 1;
  background: rgba(255,255,255,.75);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 18px;
  padding: 16px 14px;
  position: relative;
  overflow: hidden;
  animation: fadeUp 0.4s ease both;
  &::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, ${(p) => p.$accent}, ${(p) => p.$accent}60);
    border-radius: 3px 3px 0 0;
  }
`;
const StatVal = styled.div`font-size: 28px; font-weight: 800; color: #0d0d1a; letter-spacing: -0.03em; font-variant-numeric: tabular-nums;`;
const StatLabel = styled.div`font-size: 10px; color: #9ca3af; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; margin-top: 3px;`;

/* ── Section ──────────────────────────────────────── */
const SectionTitle = styled.div`font-size: 16px; font-weight: 800; color: #0d0d1a; margin-bottom: 12px; letter-spacing: -0.02em;`;

/* ── Quick Actions ────────────────────────────────── */
const QuickGrid = styled.div`display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 24px;`;
const QuickCard = styled.div`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.6);
  border-radius: 18px;
  padding: 18px 16px;
  display: flex; align-items: center; gap: 14px;
  cursor: pointer; -webkit-tap-highlight-color: transparent;
  transition: all 0.2s cubic-bezier(.4,0,.2,1);
  &:active { transform: scale(0.96); background: rgba(255,255,255,.95); }
`;
const QIcon = styled.div<{ $bg: string; $glow?: string }>`
  width: 44px; height: 44px; border-radius: 14px;
  background: ${(p) => p.$bg};
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; flex-shrink: 0;
  ${(p) => p.$glow && `box-shadow: 0 4px 12px ${p.$glow};`}
`;
const QLabel = styled.div`font-size: 13px; font-weight: 700; color: #1a1a2e;`;

/* ── Feed ─────────────────────────────────────────── */
const FeedCard = styled.div`
  background: rgba(255,255,255,.82);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 18px;
  margin-bottom: 12px;
  overflow: hidden;
  animation: fadeUp 0.4s ease both;
`;
const FeedHeader = styled.div`display: flex; align-items: center; gap: 10px; padding: 14px 16px 8px;`;
const FAvatar = styled.div<{ $bg: string }>`
  width: 38px; height: 38px; border-radius: 12px;
  background: ${(p) => p.$bg}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 11px; flex-shrink: 0;
  box-shadow: 0 3px 10px ${(p) => p.$bg}30;
`;
const FAuthorInfo = styled.div`flex: 1;`;
const FAuthor = styled.div`font-size: 13px; font-weight: 700; color: #0d0d1a;`;
const FTime = styled.div`font-size: 10px; color: #b0b4c0; font-weight: 600; margin-top: 1px;`;
const FTag = styled.span<{ $color: string }>`
  padding: 3px 10px; border-radius: 999px;
  background: ${(p) => p.$color}10; color: ${(p) => p.$color};
  font-size: 10px; font-weight: 800;
`;
const FBody = styled.div`padding: 6px 16px 12px; font-size: 13px; color: #374151; line-height: 1.55; font-weight: 500;`;
const FImage = styled.div<{ $bg: string }>`
  height: 150px; background: ${(p) => p.$bg};
  display: flex; align-items: center; justify-content: center;
  font-size: 42px; position: relative;
`;
const FActions = styled.div`display: flex; padding: 10px 16px; gap: 6px;`;
const FActionBtn = styled.button<{ $active?: boolean }>`
  display: flex; align-items: center; gap: 5px;
  padding: 6px 12px; border-radius: 999px;
  border: 1px solid ${(p) => (p.$active ? "rgba(239,68,68,.15)" : "rgba(0,0,0,.04)")};
  background: ${(p) => (p.$active ? "rgba(239,68,68,.06)" : "rgba(0,0,0,.02)")};
  font-size: 11px; font-weight: 700;
  color: ${(p) => (p.$active ? "#ef4444" : "#9ca3af")};
  cursor: pointer; font-family: inherit;
  transition: all 0.15s;
  &:active { transform: scale(0.95); }
`;

/* ── Child selector ───────────────────────────────── */
const ChildStrip = styled.div`display: flex; gap: 10px; margin-bottom: 18px; overflow-x: auto; padding-bottom: 4px;`;
const ChildChip = styled.div<{ $active?: boolean }>`
  display: flex; align-items: center; gap: 8px;
  padding: 10px 16px; border-radius: 14px;
  background: ${(p) => (p.$active ? p.theme.colors.primary : "rgba(255,255,255,.8)")};
  color: ${(p) => (p.$active ? "#fff" : "#374151")};
  border: 1px solid ${(p) => (p.$active ? p.theme.colors.primary : "rgba(255,255,255,.5)")};
  backdrop-filter: blur(8px);
  white-space: nowrap; cursor: pointer; flex-shrink: 0;
  font-size: 13px; font-weight: 700;
  transition: all 0.2s;
  ${(p) => p.$active && `box-shadow: 0 4px 16px ${p.theme.colors.primary}30;`}
  &:active { transform: scale(0.96); }
`;

export default function HomePage() {
  const navigate = useNavigate();
  const { user, role } = useUser();
  const handleRefresh = useCallback(() => new Promise<void>((r) => setTimeout(r, 1200)), []);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <>
      <AppHeader title="POGO Progress" showLogo />
      <PullToRefresh onRefresh={handleRefresh}>
        <Pad>
          <Hero $color={user.color}>
            <HeroBg />
            <Hi>{greeting()}, {user.name.split(" ")[0]}</Hi>
            <Sub>{user.school}</Sub>
            <RoleBadge>{user.roleLabel}</RoleBadge>
          </Hero>

          {role === "parent" && user.children && (
            <ChildStrip>
              {user.children.map((c, i) => (
                <ChildChip key={i} $active={i === 0}>
                  <FAvatar $bg="#00b5ad" style={{ width: 26, height: 26, fontSize: 9, borderRadius: 8 }}>{c.initials}</FAvatar>
                  {c.name}
                </ChildChip>
              ))}
            </ChildStrip>
          )}

          <StatsRow>
            {role === "pupil" && (
              <>
                <StatCard $accent="#00b5ad"><StatVal>24</StatVal><StatLabel>Reads this term</StatLabel></StatCard>
                <StatCard $accent="#f97316"><StatVal>8</StatVal><StatLabel>Merits</StatLabel></StatCard>
                <StatCard $accent="#10b981"><StatVal>3</StatVal><StatLabel>Books finished</StatLabel></StatCard>
              </>
            )}
            {role === "parent" && (
              <>
                <StatCard $accent="#00b5ad"><StatVal>24</StatVal><StatLabel>Emily's reads</StatLabel></StatCard>
                <StatCard $accent="#f97316"><StatVal>8</StatVal><StatLabel>Merits earned</StatLabel></StatCard>
                <StatCard $accent="#e74c8b"><StatVal>1</StatVal><StatLabel>Upcoming event</StatLabel></StatCard>
              </>
            )}
            {isStaff(role) && (
              <>
                <StatCard $accent="#00b5ad"><StatVal>{role === "super" ? "342" : "24"}</StatVal><StatLabel>Pupils</StatLabel></StatCard>
                <StatCard $accent="#f97316"><StatVal>{role === "super" ? "89" : "12"}</StatVal><StatLabel>Reads today</StatLabel></StatCard>
                <StatCard $accent="#e74c8b"><StatVal>{role === "super" ? "14" : "3"}</StatVal><StatLabel>Alerts</StatLabel></StatCard>
              </>
            )}
          </StatsRow>

          <SectionTitle>Quick Actions</SectionTitle>
          <QuickGrid>
            {canAccessModule(role, "reading") && (
              <QuickCard onClick={() => navigate("/reading")}>
                <QIcon $bg="#e6faf9" $glow="#00b5ad20">{"\u{1F4D6}"}</QIcon>
                <QLabel>{role === "pupil" ? "My Reading" : role === "parent" ? "Reading Log" : "Log a Read"}</QLabel>
              </QuickCard>
            )}
            {canAwardMerits(role) && (
              <QuickCard onClick={() => navigate("/modules/merits")}>
                <QIcon $bg="#fff7ed" $glow="#f9731620">{"\u2B50"}</QIcon>
                <QLabel>Give Merit</QLabel>
              </QuickCard>
            )}
            {(role === "pupil" || role === "parent") && canAccessModule(role, "merits") && (
              <QuickCard onClick={() => navigate("/modules/merits")}>
                <QIcon $bg="#fff7ed" $glow="#f9731620">{"\u2B50"}</QIcon>
                <QLabel>{role === "pupil" ? "My Merits" : "View Merits"}</QLabel>
              </QuickCard>
            )}
            {canAccessModule(role, "parents-evening") && (
              <QuickCard onClick={() => navigate("/modules/parents-evening")}>
                <QIcon $bg="#eff1ff" $glow="#3b82f620">{"\u{1F4C5}"}</QIcon>
                <QLabel>{role === "parent" ? "Book Slot" : "Parents' Eve"}</QLabel>
              </QuickCard>
            )}
            {isStaff(role) && (
              <QuickCard onClick={() => navigate("/modules/observations")}>
                <QIcon $bg="#fef7fa" $glow="#e74c8b20">{"\u{1F441}"}</QIcon>
                <QLabel>Observation</QLabel>
              </QuickCard>
            )}
            {canAccessModule(role, "feed") && (
              <QuickCard onClick={() => navigate("/modules/feed")}>
                <QIcon $bg="#eff1ff" $glow="#3b82f620">{"\u{1F4E2}"}</QIcon>
                <QLabel>School Feed</QLabel>
              </QuickCard>
            )}
          </QuickGrid>

          <SectionTitle>Feed</SectionTitle>

          {/* ── Pupil feed ─────────────────────────────── */}
          {role === "pupil" && (
            <>
              <FeedCard style={{ animationDelay: "0.05s" }}>
                <FeedHeader>
                  <FAvatar $bg="#e74c8b">SM</FAvatar>
                  <FAuthorInfo><FAuthor>Mrs Mitchell</FAuthor><FTime>Today, 2:30pm</FTime></FAuthorInfo>
                  <FTag $color="#00b5ad">Class 4</FTag>
                </FeedHeader>
                <FBody>Well done on your reading this week Emily! You've moved up to the next reading band. Keep it up — you're a superstar! {"\u{1F31F}"}</FBody>
                <FActions>
                  <FActionBtn $active>{"\u2764\uFE0F"} 3</FActionBtn>
                  <FActionBtn>{"\u{1F4AC}"} 1</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.1s" }}>
                <FeedHeader>
                  <FAvatar $bg="#00b5ad">OP</FAvatar>
                  <FAuthorInfo><FAuthor>Oakwood Primary</FAuthor><FTime>Yesterday</FTime></FAuthorInfo>
                  <FTag $color="#3b82f6">School</FTag>
                </FeedHeader>
                <FBody>World Book Day is next Thursday! Come dressed as your favourite book character. We can't wait to see your amazing costumes!</FBody>
                <FImage $bg="#eff1ff">{"\u{1F4DA}"}</FImage>
                <FActions>
                  <FActionBtn>{"\u2764\uFE0F"} 24</FActionBtn>
                  <FActionBtn>{"\u{1F4AC}"} 8</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.15s" }}>
                <FeedHeader>
                  <FAvatar $bg="#f97316">{"\u2B50"}</FAvatar>
                  <FAuthorInfo><FAuthor>Merit Awarded</FAuthor><FTime>Yesterday</FTime></FAuthorInfo>
                  <FTag $color="#f97316">Merit</FTag>
                </FeedHeader>
                <FBody>You earned a Gold Merit for helping a classmate with their reading. Fantastic teamwork!</FBody>
                <FActions>
                  <FActionBtn $active>{"\u2764\uFE0F"} 5</FActionBtn>
                </FActions>
              </FeedCard>
            </>
          )}

          {/* ── Parent feed ────────────────────────────── */}
          {role === "parent" && (
            <>
              <FeedCard style={{ animationDelay: "0.05s" }}>
                <FeedHeader>
                  <FAvatar $bg="#00b5ad">EJ</FAvatar>
                  <FAuthorInfo><FAuthor>Emily's Reading</FAuthor><FTime>2 mins ago</FTime></FAuthorInfo>
                  <FTag $color="#00b5ad">Reading</FTag>
                </FeedHeader>
                <FBody>Emily read "Charlotte's Web" — Chapter 5, pages 45-60. She read aloud beautifully and predicted what would happen next.</FBody>
                <FActions>
                  <FActionBtn>{"\u{1F4AC}"} Add comment</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.1s" }}>
                <FeedHeader>
                  <FAvatar $bg="#e74c8b">SM</FAvatar>
                  <FAuthorInfo><FAuthor>Mrs Mitchell</FAuthor><FTime>1 hour ago</FTime></FAuthorInfo>
                  <FTag $color="#e74c8b">Teacher</FTag>
                </FeedHeader>
                <FBody>Great progress Emily! She's really growing in confidence with her reading comprehension. Keep encouraging her at home — it's making a real difference.</FBody>
                <FActions>
                  <FActionBtn $active>{"\u2764\uFE0F"} 1</FActionBtn>
                  <FActionBtn>{"\u{1F4AC}"} Reply</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.15s" }}>
                <FeedHeader>
                  <FAvatar $bg="#00b5ad">OP</FAvatar>
                  <FAuthorInfo><FAuthor>Oakwood Primary</FAuthor><FTime>Yesterday</FTime></FAuthorInfo>
                  <FTag $color="#3b82f6">School</FTag>
                </FeedHeader>
                <FBody>Reminder: World Book Day is next Thursday! Children are invited to come dressed as their favourite book character.</FBody>
                <FImage $bg="#eff1ff">{"\u{1F4DA}"}</FImage>
                <FActions>
                  <FActionBtn>{"\u2764\uFE0F"} 24</FActionBtn>
                  <FActionBtn>{"\u{1F4AC}"} 8</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.2s" }}>
                <FeedHeader>
                  <FAvatar $bg="#f97316">{"\u2B50"}</FAvatar>
                  <FAuthorInfo><FAuthor>Emily earned a merit!</FAuthor><FTime>Yesterday</FTime></FAuthorInfo>
                  <FTag $color="#f97316">Merit</FTag>
                </FeedHeader>
                <FBody>Gold Merit — Helping a classmate with their reading. Fantastic teamwork!</FBody>
                <FActions>
                  <FActionBtn $active>{"\u2764\uFE0F"} 5</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.25s" }}>
                <FeedHeader>
                  <FAvatar $bg="#f97316">PTA</FAvatar>
                  <FAuthorInfo><FAuthor>PTA</FAuthor><FTime>2 days ago</FTime></FAuthorInfo>
                  <FTag $color="#f97316">Event</FTag>
                </FeedHeader>
                <FBody>Summer Fair planning meeting this Friday at 3:30pm in the school hall. All parents welcome! We need volunteers for the cake stall.</FBody>
                <FImage $bg="#fef0f5">{"\u{1F382}"}</FImage>
                <FActions>
                  <FActionBtn>{"\u2764\uFE0F"} 8</FActionBtn>
                  <FActionBtn>{"\u{1F4AC}"} 3</FActionBtn>
                </FActions>
              </FeedCard>
            </>
          )}

          {/* ── Staff feed ─────────────────────────────── */}
          {isStaff(role) && (
            <>
              <FeedCard style={{ animationDelay: "0.05s" }}>
                <FeedHeader>
                  <FAvatar $bg="#00b5ad">EJ</FAvatar>
                  <FAuthorInfo><FAuthor>Emily Jones</FAuthor><FTime>2 mins ago</FTime></FAuthorInfo>
                  <FTag $color="#00b5ad">Reading</FTag>
                </FeedHeader>
                <FBody>Read "Charlotte's Web" — Chapter 5, 15 pages. Parent comment: "Emily read aloud beautifully and could predict what would happen next."</FBody>
                <FActions>
                  <FActionBtn>{"\u{1F4AC}"} Reply to parent</FActionBtn>
                  <FActionBtn>{"\u2705"} Acknowledge</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.1s" }}>
                <FeedHeader>
                  <FAvatar $bg="#e74c8b">SR</FAvatar>
                  <FAuthorInfo><FAuthor>Sophie Roberts</FAuthor><FTime>15 mins ago</FTime></FAuthorInfo>
                  <FTag $color="#f97316">Merit</FTag>
                </FeedHeader>
                <FBody>Awarded Gold Merit for excellent creative writing. Her story about a time-travelling cat was wonderfully imaginative!</FBody>
                <FActions>
                  <FActionBtn $active>{"\u2764\uFE0F"} 2</FActionBtn>
                  <FActionBtn>{"\u{1F4AC}"} 1</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.15s" }}>
                <FeedHeader>
                  <FAvatar $bg="#f97316">TW</FAvatar>
                  <FAuthorInfo><FAuthor>Tom Williams</FAuthor><FTime>22 mins ago</FTime></FAuthorInfo>
                  <FTag $color="#10b981">Assessment</FTag>
                </FeedHeader>
                <FBody>Completed phonics assessment — Stage 4 achieved. Excellent progress this half-term, moving up from Stage 3.</FBody>
                <FActions>
                  <FActionBtn>{"\u{1F4CB}"} View report</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.2s" }}>
                <FeedHeader>
                  <FAvatar $bg="#3b82f6">JB</FAvatar>
                  <FAuthorInfo><FAuthor>Jack Brown</FAuthor><FTime>35 mins ago</FTime></FAuthorInfo>
                  <FTag $color="#8b5cf6">Observation</FTag>
                </FeedHeader>
                <FBody>Observation logged — developing fine motor skills during art session. Jack showed great concentration with scissors and was able to cut along curved lines independently.</FBody>
                <FImage $bg="#eff1ff">{"\u{1F3A8}"}</FImage>
                <FActions>
                  <FActionBtn>{"\u2764\uFE0F"} 3</FActionBtn>
                  <FActionBtn>{"\u{1F4AC}"} Add note</FActionBtn>
                </FActions>
              </FeedCard>
              <FeedCard style={{ animationDelay: "0.25s" }}>
                <FeedHeader>
                  <FAvatar $bg="#10b981">MK</FAvatar>
                  <FAuthorInfo><FAuthor>Mia King</FAuthor><FTime>1 hour ago</FTime></FAuthorInfo>
                  <FTag $color="#00b5ad">Reading</FTag>
                </FeedHeader>
                <FBody>Read "The BFG" — 20 pages with parent comment: "Mia absolutely loved reading about the dream jars. She wants to make her own!"</FBody>
                <FActions>
                  <FActionBtn>{"\u{1F4AC}"} Reply</FActionBtn>
                  <FActionBtn>{"\u2705"} Acknowledge</FActionBtn>
                </FActions>
              </FeedCard>
              {role === "super" && (
                <FeedCard style={{ animationDelay: "0.3s" }}>
                  <FeedHeader>
                    <FAvatar $bg="#3b82f6">{"\u{1F3EB}"}</FAvatar>
                    <FAuthorInfo><FAuthor>Elm Park Primary</FAuthor><FTime>1 hour ago</FTime></FAuthorInfo>
                    <FTag $color="#3b82f6">Trust</FTag>
                  </FeedHeader>
                  <FBody>Weekly reading target achieved — 94% of pupils read at least 3 times this week. Up from 87% last week. Excellent progress across the school.</FBody>
                  <FActions>
                    <FActionBtn $active>{"\u2764\uFE0F"} 6</FActionBtn>
                    <FActionBtn>{"\u{1F4CA}"} View data</FActionBtn>
                  </FActions>
                </FeedCard>
              )}
            </>
          )}
        </Pad>
      </PullToRefresh>
    </>
  );
}
