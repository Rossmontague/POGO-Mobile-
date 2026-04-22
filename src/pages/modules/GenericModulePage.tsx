import React from "react";
import styled, { keyframes } from "styled-components";
import { useParams } from "react-router-dom";
import AppHeader from "../../components/AppHeader";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Scroll = styled.div`flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;`;
const Pad = styled.div`padding: 16px;`;

const Card = styled.div`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px;
  padding: 32px 24px;
  text-align: center;
  margin-bottom: 16px;
  animation: ${fadeUp} 0.35s ease both;
`;
const BigIcon = styled.div`font-size: 56px; margin-bottom: 12px;`;
const Title = styled.div`font-size: 18px; font-weight: 800; color: #0d0d1a; margin-bottom: 6px;`;
const Desc = styled.div`font-size: 13px; color: #6b7280; line-height: 1.5; max-width: 280px; margin: 0 auto; font-weight: 500;`;

const SectionTitle = styled.div`
  font-size: 11px; font-weight: 800; color: #b0b4c0;
  text-transform: uppercase; letter-spacing: 0.08em;
  margin-bottom: 10px; padding-left: 4px;
`;

const FeatureList = styled.div`display: flex; flex-direction: column; gap: 10px;`;
const Feature = styled.div`
  background: rgba(255,255,255,.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 16px;
  padding: 16px;
  display: flex; align-items: center; gap: 14px;
  animation: ${fadeUp} 0.35s ease both;
`;
const FIcon = styled.div<{ $bg: string }>`
  width: 44px; height: 44px; border-radius: 13px;
  background: ${(p) => p.$bg};
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; flex-shrink: 0;
  box-shadow: 0 3px 10px ${(p) => p.$bg}60;
`;
const FInfo = styled.div`flex: 1;`;
const FTitle = styled.div`font-size: 14px; font-weight: 700; color: #0d0d1a;`;
const FDesc = styled.div`font-size: 12px; color: #b0b4c0; margin-top: 2px; font-weight: 500;`;

const MODULE_CONFIG: Record<string, { icon: string; title: string; desc: string; features: { icon: string; bg: string; title: string; desc: string }[] }> = {
  dashboard: {
    icon: "\u{1F4CA}", title: "Dashboard", desc: "Overview of school performance, attendance and key metrics at a glance.",
    features: [
      { icon: "\u{1F4C8}", bg: "#f0fdf4", title: "Performance Trends", desc: "Track progress across all subjects" },
      { icon: "\u{1F465}", bg: "#eff6ff", title: "Attendance Overview", desc: "Daily attendance rates and patterns" },
      { icon: "\u{1F514}", bg: "#fff7ed", title: "Key Alerts", desc: "Important notifications and actions needed" },
    ],
  },
  timeline: {
    icon: "\u{1F4CB}", title: "Timeline", desc: "Chronological view of all pupil activities, milestones and achievements.",
    features: [
      { icon: "\u{1F4C5}", bg: "#eff6ff", title: "Activity Feed", desc: "See all events in order" },
      { icon: "\u{1F50D}", bg: "#fef7fa", title: "Filter & Search", desc: "Find specific events quickly" },
      { icon: "\u{1F4CC}", bg: "#f0fdf4", title: "Milestones", desc: "Track key moments in learning journeys" },
    ],
  },
  observations: {
    icon: "\u{1F441}", title: "Observations", desc: "Record and review structured observations for each pupil's development.",
    features: [
      { icon: "\u{1F4F7}", bg: "#fff7ed", title: "Photo Evidence", desc: "Attach photos to observations" },
      { icon: "\u{1F3AF}", bg: "#f0fdf4", title: "Link to Curriculum", desc: "Map observations to learning goals" },
      { icon: "\u{1F4DD}", bg: "#eff6ff", title: "Quick Notes", desc: "Jot observations on the go" },
    ],
  },
  curriculum: {
    icon: "\u{1F393}", title: "Curriculum", desc: "Manage curriculum frameworks, subjects and learning objectives.",
    features: [
      { icon: "\u{1F4DA}", bg: "#eff6ff", title: "Subject Management", desc: "Organise subjects and topics" },
      { icon: "\u2705", bg: "#f0fdf4", title: "Objective Tracking", desc: "Monitor coverage across objectives" },
      { icon: "\u{1F4CB}", bg: "#fef7fa", title: "Planning Tools", desc: "Long and medium-term planning" },
    ],
  },
  assessment: {
    icon: "\u2705", title: "Assessment", desc: "Track pupil assessments, progress and attainment across the curriculum.",
    features: [
      { icon: "\u{1F4CA}", bg: "#f0fdf4", title: "Progress Tracking", desc: "Monitor attainment levels over time" },
      { icon: "\u{1F4DD}", bg: "#eff6ff", title: "Record Assessments", desc: "Log formal and informal assessments" },
      { icon: "\u{1F4C4}", bg: "#fff7ed", title: "Reports", desc: "Generate assessment reports" },
    ],
  },
  "parent-portal": {
    icon: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}", title: "Parent Portal", desc: "Communication hub between school and parents with updates and messaging.",
    features: [
      { icon: "\u{1F4E9}", bg: "#eff6ff", title: "Messages", desc: "Direct communication with parents" },
      { icon: "\u{1F4F0}", bg: "#f0fdf4", title: "News & Updates", desc: "Share school news and announcements" },
      { icon: "\u{1F4CB}", bg: "#fef7fa", title: "Consent Forms", desc: "Digital consent and permissions" },
    ],
  },
  clubs: {
    icon: "\u26BD", title: "After School Clubs", desc: "Manage club bookings, attendance and payments for extracurricular activities.",
    features: [
      { icon: "\u{1F4C5}", bg: "#eff6ff", title: "Club Schedule", desc: "View and manage club timetables" },
      { icon: "\u{1F4B3}", bg: "#f0fdf4", title: "Payments", desc: "Track fees and payments" },
      { icon: "\u{1F4CB}", bg: "#fff7ed", title: "Registers", desc: "Take attendance for each session" },
    ],
  },
  "pupil-collection": {
    icon: "\u{1F6B6}", title: "Pupil Collection", desc: "Manage safe pick-up procedures with authorised collector verification.",
    features: [
      { icon: "\u{1F512}", bg: "#fef7fa", title: "Authorised Collectors", desc: "Manage approved pick-up contacts" },
      { icon: "\u{1F4F1}", bg: "#eff6ff", title: "Live Check-out", desc: "Real-time pupil departure tracking" },
      { icon: "\u26A0\uFE0F", bg: "#fff7ed", title: "Alerts", desc: "Flagged or unusual collection requests" },
    ],
  },
  finance: {
    icon: "\u{1F4B0}", title: "Finance", desc: "School finance management including budgets, invoicing and payment tracking.",
    features: [
      { icon: "\u{1F4C8}", bg: "#f0fdf4", title: "Budget Overview", desc: "Track income and expenditure" },
      { icon: "\u{1F4B3}", bg: "#eff6ff", title: "Invoicing", desc: "Send and manage invoices" },
      { icon: "\u{1F4CA}", bg: "#fff7ed", title: "Reports", desc: "Financial reporting and analytics" },
    ],
  },
  lms: {
    icon: "\u{1F4DA}", title: "LMS", desc: "Learning Management System for setting assignments, resources and online learning.",
    features: [
      { icon: "\u{1F4DD}", bg: "#eff6ff", title: "Assignments", desc: "Set and track homework tasks" },
      { icon: "\u{1F4C1}", bg: "#f0fdf4", title: "Resources", desc: "Share learning materials" },
      { icon: "\u{1F4CA}", bg: "#fef7fa", title: "Progress", desc: "Monitor completion rates" },
    ],
  },
  "mat-dashboard": {
    icon: "\u{1F3E2}", title: "MAT Dashboard", desc: "Multi-Academy Trust overview with cross-school comparison and analytics.",
    features: [
      { icon: "\u{1F3EB}", bg: "#eff6ff", title: "School Comparison", desc: "Compare performance across trust schools" },
      { icon: "\u{1F4CA}", bg: "#f0fdf4", title: "Trust Analytics", desc: "Aggregated data and trends" },
      { icon: "\u{1F4CB}", bg: "#fff7ed", title: "Benchmarking", desc: "Benchmark against national data" },
    ],
  },
  governance: {
    icon: "\u{1F3DB}", title: "Governance", desc: "Governor dashboard with meeting management, documents and school oversight.",
    features: [
      { icon: "\u{1F4C5}", bg: "#eff6ff", title: "Meetings", desc: "Schedule and manage governor meetings" },
      { icon: "\u{1F4C4}", bg: "#f0fdf4", title: "Documents", desc: "Access policies and reports" },
      { icon: "\u{1F50D}", bg: "#fef7fa", title: "School Monitoring", desc: "Oversight of school performance" },
    ],
  },
  reports: {
    icon: "\u{1F4C4}", title: "Reports", desc: "Generate and export comprehensive reports across all modules.",
    features: [
      { icon: "\u{1F4CA}", bg: "#f0fdf4", title: "Custom Reports", desc: "Build reports with flexible filters" },
      { icon: "\u{1F4E4}", bg: "#eff6ff", title: "Export", desc: "Download as PDF or CSV" },
      { icon: "\u{1F4C5}", bg: "#fff7ed", title: "Scheduled Reports", desc: "Auto-generate on a schedule" },
    ],
  },
  settings: {
    icon: "\u2699\uFE0F", title: "Settings", desc: "Configure school settings, user permissions and system preferences.",
    features: [
      { icon: "\u{1F465}", bg: "#eff6ff", title: "User Management", desc: "Manage staff accounts and roles" },
      { icon: "\u{1F3EB}", bg: "#f0fdf4", title: "School Setup", desc: "Classes, terms and year groups" },
      { icon: "\u{1F512}", bg: "#fef7fa", title: "Permissions", desc: "Configure access controls" },
    ],
  },
};

export default function GenericModulePage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const config = MODULE_CONFIG[moduleId || ""] || {
    icon: "\u{1F4CB}", title: moduleId || "Module", desc: "Module content", features: [],
  };

  return (
    <>
      <AppHeader title={config.title} showBack />
      <Scroll>
        <Pad>
          <Card>
            <BigIcon>{config.icon}</BigIcon>
            <Title>{config.title}</Title>
            <Desc>{config.desc}</Desc>
          </Card>
          <SectionTitle>Features</SectionTitle>
          <FeatureList>
            {config.features.map((f, i) => (
              <Feature key={i} style={{ animationDelay: `${i * 0.08}s` }}>
                <FIcon $bg={f.bg}>{f.icon}</FIcon>
                <FInfo>
                  <FTitle>{f.title}</FTitle>
                  <FDesc>{f.desc}</FDesc>
                </FInfo>
              </Feature>
            ))}
          </FeatureList>
        </Pad>
      </Scroll>
    </>
  );
}
