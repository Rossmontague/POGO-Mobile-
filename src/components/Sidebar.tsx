import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";

const Aside = styled.aside<{ $collapsed: boolean }>`
  width: ${(p) => (p.$collapsed ? "60px" : "240px")};
  background: ${(p) => p.theme.colors.sidebarBg};
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow-y: auto;
  height: 100vh;
  position: sticky;
  top: 0;
  transition: width 0.2s;
  @media (max-width: 768px) { display: none; }
`;
const Header = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 16px 14px; border-bottom: 1px solid rgba(255,255,255,.06);
`;
const Tiles = styled.div`display: flex; gap: 3px;`;
const Tile = styled.div<{ $bg: string }>`
  width: 26px; height: 26px; border-radius: 5px; display: flex;
  align-items: center; justify-content: center; font-weight: 800;
  font-size: 13px; color: #fff; background: ${(p) => p.$bg};
`;
const ModName = styled.span<{ $hidden: boolean }>`
  font-size: 15px; font-weight: 700; color: #fff; flex: 1;
  display: ${(p) => (p.$hidden ? "none" : "block")};
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
`;
const CollapseBtn = styled.button`
  width: 28px; height: 28px; border-radius: 8px;
  background: rgba(255,255,255,.06); border: none; display: flex;
  align-items: center; justify-content: center; cursor: pointer;
  color: rgba(255,255,255,.4); font-size: 12px;
  &:hover { background: rgba(255,255,255,.12); color: #fff; }
`;
const Nav = styled.nav`flex: 1; padding: 8px 0; display: flex; flex-direction: column; gap: 1px;`;
const Divider = styled.div`height: 1px; background: rgba(255,255,255,.06); margin: 6px 16px;`;
const Item = styled.div<{ $active: boolean; $collapsed: boolean }>`
  display: flex; align-items: center; gap: 12px; height: 40px;
  padding: ${(p) => (p.$collapsed ? "0" : "0 12px")};
  justify-content: ${(p) => (p.$collapsed ? "center" : "flex-start")};
  margin: 0 8px; border-radius: 8px; cursor: pointer;
  color: ${(p) => (p.$active ? p.theme.colors.sidebarActiveText : p.theme.colors.sidebarText)};
  background: ${(p) => (p.$active ? p.theme.colors.sidebarActiveBg : "transparent")};
  font-size: 18px; position: relative; transition: background .15s, color .15s;
  &:hover { background: ${(p) => (p.$active ? p.theme.colors.sidebarActiveBg : p.theme.colors.sidebarHoverBg)}; color: ${(p) => (p.$active ? p.theme.colors.sidebarActiveText : p.theme.colors.sidebarHoverText)}; }
  ${(p) => p.$active && `&::before { content:''; position:absolute; left:-8px; top:50%; transform:translateY(-50%); width:3px; height:22px; background:${p.theme.colors.sidebarActiveText}; border-radius:0 3px 3px 0; }`}
`;
const Label = styled.span<{ $hidden: boolean }>`
  font-size: 13px; font-weight: 600; color: inherit;
  display: ${(p) => (p.$hidden ? "none" : "inline")};
`;
const Footer = styled.div`flex-shrink: 0; border-top: 1px solid rgba(255,255,255,.06); padding: 14px 16px;`;
const Profile = styled.div`display: flex; align-items: center; gap: 10px;`;
const Avatar = styled.div`
  width: 36px; height: 36px; border-radius: 10px; background: #00b5ad;
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 13px; color: #fff; flex-shrink: 0;
`;
const PName = styled.div`font-size: 13px; font-weight: 700; color: #fff;`;
const PRole = styled.div`font-size: 11px; color: #9ca3af; margin-top: 1px;`;

const NAV_ITEMS = [
  { icon: "\u{1F4CA}", label: "Dashboard", path: "/" },
  { icon: "\u{1F4CB}", label: "Timeline", path: "/timeline" },
  { icon: "\u{1F441}", label: "Observations", path: "/observations" },
  { icon: "\u{1F393}", label: "Curriculum", path: "/curriculum" },
  { icon: "\u2705", label: "Assessment", path: "/assessment" },
  { divider: true },
  { icon: "\u{1F4D6}", label: "Reading", path: "/reading" },
  { icon: "\u{1F4C5}", label: "Parents\u2019 Evening", path: "/parents-evening" },
  { divider: true },
  { icon: "\u{1F464}", label: "Pupils", path: "/pupils" },
  { icon: "\u{1F465}", label: "Groups", path: "/groups" },
  { icon: "\u{1F4C4}", label: "Reports", path: "/reports" },
  { icon: "\u2699\uFE0F", label: "Settings", path: "/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Aside $collapsed={collapsed}>
      <Header>
        {!collapsed && <Tiles><Tile $bg="#00b5ad">P</Tile><Tile $bg="#f97316">O</Tile><Tile $bg="#22c55e">G</Tile><Tile $bg="#00b5ad">O</Tile></Tiles>}
        <ModName $hidden={collapsed}>Progress</ModName>
        <CollapseBtn onClick={() => setCollapsed(!collapsed)}>{collapsed ? "\u00BB" : "\u00AB"}</CollapseBtn>
      </Header>
      <Nav>
        {NAV_ITEMS.map((item, i) =>
          "divider" in item ? <Divider key={i} /> : (
            <Item key={item.path} $active={location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path!))} $collapsed={collapsed} onClick={() => navigate(item.path!)}>
              <span style={{ width: 20, textAlign: "center", flexShrink: 0 }}>{item.icon}</span>
              <Label $hidden={collapsed}>{item.label}</Label>
            </Item>
          )
        )}
      </Nav>
      <Footer>
        <Profile>
          <Avatar>SM</Avatar>
          {!collapsed && <div><PName>Sarah Mitchell</PName><PRole>Admin</PRole></div>}
        </Profile>
      </Footer>
    </Aside>
  );
}
