import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import AppHeader from "../../components/AppHeader";
import { useUser, isStaff } from "../../context/UserContext";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Scroll = styled.div`flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;`;
const Pad = styled.div`padding: 16px;`;

const Banner = styled.div`
  background: linear-gradient(135deg, #e74c8b, #d63f7e);
  border-radius: 18px; padding: 22px 20px; margin-bottom: 16px;
  box-shadow: 0 6px 24px rgba(231,76,139,.25);
  animation: ${fadeUp} 0.35s ease both;
`;
const BTitle = styled.div`font-size: 16px; font-weight: 800; color: #fff;`;
const BSub = styled.div`font-size: 12px; color: rgba(255,255,255,.8); margin-top: 4px; font-weight: 500;`;

const TabRow = styled.div`
  display: flex; gap: 8px; margin-bottom: 14px;
  background: rgba(255,255,255,.4);
  backdrop-filter: blur(8px);
  border-radius: 14px;
  padding: 4px;
`;
const TabBtn = styled.button<{ $active: boolean }>`
  flex: 1; padding: 10px; border-radius: 10px; border: none;
  background: ${(p) => (p.$active ? "#e74c8b" : "transparent")};
  color: ${(p) => (p.$active ? "#fff" : "#6b7280")};
  font-size: 13px; font-weight: 600; cursor: pointer; font-family: inherit;
  transition: all 0.2s ease;
  ${(p) => p.$active && "box-shadow: 0 4px 16px rgba(231,76,139,.30);"}
`;

const SlotCard = styled.div<{ $booked?: boolean }>`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px;
  padding: 14px 16px;
  margin-bottom: 10px;
  display: flex; align-items: center; gap: 12px;
  border-left: 4px solid ${(p) => (p.$booked ? "#22c55e" : "rgba(255,255,255,.5)")};
  cursor: pointer;
  animation: ${fadeUp} 0.35s ease both;
  &:active { background: rgba(255,255,255,.6); }
`;
const TimeSlot = styled.div`
  background: rgba(255,255,255,.6);
  backdrop-filter: blur(4px);
  border-radius: 12px; padding: 8px 12px;
  text-align: center; flex-shrink: 0; min-width: 60px;
`;
const TTime = styled.div`font-size: 14px; font-weight: 700; color: #0d0d1a;`;
const TDur = styled.div`font-size: 10px; color: #b0b4c0; font-weight: 600;`;
const SInfo = styled.div`flex: 1; min-width: 0;`;
const SName = styled.div`font-size: 14px; font-weight: 700; color: #0d0d1a;`;
const STeacher = styled.div`font-size: 12px; color: #6b7280; margin-top: 1px; font-weight: 500;`;
const StatusDot = styled.div<{ $color: string }>`
  padding: 4px 10px; border-radius: 999px;
  background: ${(p) => p.$color}15; color: ${(p) => p.$color};
  font-size: 11px; font-weight: 700; flex-shrink: 0;
`;

const BookBtn = styled.button`
  width: 100%; padding: 14px; border-radius: 14px; border: none;
  background: linear-gradient(135deg, #e74c8b, #d63f7e);
  color: #fff; font-size: 14px; font-weight: 700;
  cursor: pointer; font-family: inherit; margin-top: 4px;
  box-shadow: 0 6px 24px rgba(231,76,139,.30);
  &:active { background: #d63f7e; }
`;

const InfoCard = styled.div`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 12px;
  animation: ${fadeUp} 0.35s ease both;
`;
const InfoTitle = styled.div`font-size: 14px; font-weight: 800; color: #0d0d1a; margin-bottom: 6px;`;
const InfoText = styled.div`font-size: 13px; color: #6b7280; line-height: 1.5; font-weight: 500;`;

const TEACHER_SLOTS = [
  { time: "3:30", dur: "10 min", parent: "Mrs Jones", teacher: "Class 4 \u2014 Mrs Mitchell", booked: true, status: "Confirmed" },
  { time: "3:40", dur: "10 min", parent: "Mr Williams", teacher: "Class 4 \u2014 Mrs Mitchell", booked: true, status: "Confirmed" },
  { time: "3:50", dur: "10 min", parent: "Available", teacher: "Class 4 \u2014 Mrs Mitchell", booked: false, status: "Open" },
  { time: "4:00", dur: "10 min", parent: "Mrs Roberts", teacher: "Class 4 \u2014 Mrs Mitchell", booked: true, status: "Confirmed" },
  { time: "4:10", dur: "10 min", parent: "Available", teacher: "Class 4 \u2014 Mrs Mitchell", booked: false, status: "Open" },
  { time: "4:20", dur: "10 min", parent: "Mr Brown", teacher: "Class 4 \u2014 Mrs Mitchell", booked: true, status: "Pending" },
];

const PARENT_SLOTS = [
  { time: "4:00", dur: "10 min", parent: "Your booking", teacher: "Mrs Mitchell \u2014 Emily (Class 4)", booked: true, status: "Confirmed" },
  { time: "4:30", dur: "10 min", parent: "Your booking", teacher: "Mr Davies \u2014 Tom (Class 1)", booked: true, status: "Pending" },
];

const AVAILABLE_SLOTS = [
  { time: "3:50", dur: "10 min", parent: "Available", teacher: "Mrs Mitchell \u2014 Class 4", booked: false, status: "Book" },
  { time: "4:10", dur: "10 min", parent: "Available", teacher: "Mrs Mitchell \u2014 Class 4", booked: false, status: "Book" },
  { time: "5:00", dur: "10 min", parent: "Available", teacher: "Mr Davies \u2014 Class 1", booked: false, status: "Book" },
];

export default function ParentsEveningPage() {
  const { role } = useUser();
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  return (
    <>
      <AppHeader title="Parents' Evening" showBack />
      <Scroll>
        <Pad>
          <Banner>
            <BTitle>Spring Term Parents' Evening</BTitle>
            <BSub>Thursday 3rd April \u2014 3:30pm to 6:00pm</BSub>
          </Banner>

          {role === "parent" && (
            <>
              <InfoCard>
                <InfoTitle>{"\u{1F4C5}"} Your Bookings</InfoTitle>
                <InfoText>You have 2 appointments booked for this parents' evening.</InfoText>
              </InfoCard>
              {PARENT_SLOTS.map((s, i) => (
                <SlotCard key={i} $booked={s.booked} style={{ animationDelay: `${(i + 1) * 0.06}s` }}>
                  <TimeSlot><TTime>{s.time}</TTime><TDur>{s.dur}</TDur></TimeSlot>
                  <SInfo><SName>{s.teacher}</SName><STeacher>{s.status}</STeacher></SInfo>
                  <StatusDot $color={s.status === "Confirmed" ? "#22c55e" : "#f59e0b"}>{s.status}</StatusDot>
                </SlotCard>
              ))}

              <InfoCard style={{ marginTop: 12, animationDelay: "0.18s" }}>
                <InfoTitle>{"\u{1F4CB}"} Available Slots</InfoTitle>
                <InfoText>Tap a slot to book an appointment with your child's teacher.</InfoText>
              </InfoCard>
              {AVAILABLE_SLOTS.map((s, i) => (
                <SlotCard key={i} $booked={false} style={{ animationDelay: `${(i + 4) * 0.06}s` }}>
                  <TimeSlot><TTime>{s.time}</TTime><TDur>{s.dur}</TDur></TimeSlot>
                  <SInfo><SName>{s.teacher}</SName></SInfo>
                  <StatusDot $color="#3b82f6">Book</StatusDot>
                </SlotCard>
              ))}
            </>
          )}

          {isStaff(role) && (
            <>
              <TabRow>
                <TabBtn $active={tab === "upcoming"} onClick={() => setTab("upcoming")}>Upcoming</TabBtn>
                <TabBtn $active={tab === "past"} onClick={() => setTab("past")}>Past</TabBtn>
              </TabRow>

              {TEACHER_SLOTS.map((s, i) => (
                <SlotCard key={i} $booked={s.booked} style={{ animationDelay: `${i * 0.06}s` }}>
                  <TimeSlot><TTime>{s.time}</TTime><TDur>{s.dur}</TDur></TimeSlot>
                  <SInfo><SName>{s.parent}</SName><STeacher>{s.teacher}</STeacher></SInfo>
                  <StatusDot $color={s.status === "Confirmed" ? "#22c55e" : s.status === "Pending" ? "#f59e0b" : "#3b82f6"}>
                    {s.status}
                  </StatusDot>
                </SlotCard>
              ))}
            </>
          )}
        </Pad>
      </Scroll>
    </>
  );
}
