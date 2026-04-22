import React from "react";
import styled from "styled-components";
import AnimatedRoutes from "./AnimatedRoutes";
import BottomTabs from "./BottomTabs";

const Shell = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  width: 100%;
  max-width: 430px;
  margin: 0 auto;
  background: ${(p) => p.theme.colors.pageBg};
  overflow: hidden;
  position: relative;

  @media (min-width: 431px) {
    border-radius: 24px;
    margin-top: 16px;
    height: calc(100dvh - 32px);
    box-shadow:
      0 0 0 1px rgba(0,0,0,.06),
      0 24px 80px rgba(0,0,0,.12),
      0 8px 24px rgba(0,0,0,.06);
  }
`;

export default function AppLayout() {
  return (
    <Shell>
      <AnimatedRoutes />
      <BottomTabs />
    </Shell>
  );
}
