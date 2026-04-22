import React from "react";
import styled from "styled-components";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";

const Shell = styled.div`display: flex; height: 100vh; overflow: hidden;
  @media (max-width: 768px) { flex-direction: column; height: 100%; }
`;
const Main = styled.div`flex: 1; overflow-y: auto; background: ${(p) => p.theme.colors.pageBg};`;

export default function Layout() {
  return (
    <Shell>
      <MobileNav />
      <Sidebar />
      <Main><Outlet /></Main>
    </Shell>
  );
}
