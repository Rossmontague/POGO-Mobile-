import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import { useUser, DEMO_PROFILES, Role, isStaff, canManageSettings } from "../context/UserContext";

const Scroll = styled.div`flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;`;
const Pad = styled.div`padding: 16px 16px 24px;`;

const ProfileCard = styled.div`
  background: rgba(255,255,255,.8); backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 24px; padding: 28px 20px;
  margin-bottom: 18px;
  display: flex; flex-direction: column; align-items: center; gap: 10px;
  position: relative; overflow: hidden;
`;
const AvatarRing = styled.div<{ $color: string }>`
  width: 80px; height: 80px; border-radius: 22px;
  padding: 3px;
  background: linear-gradient(135deg, ${(p) => p.$color}, ${(p) => p.$color}80, ${(p) => p.$color});
  box-shadow: 0 6px 24px ${(p) => p.$color}30;
`;
const BigAvatar = styled.div<{ $bg: string }>`
  width: 100%; height: 100%; border-radius: 19px;
  background: ${(p) => p.$bg}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 24px;
`;
const UserName = styled.div`font-size: 22px; font-weight: 800; color: #0d0d1a; letter-spacing: -0.03em;`;
const UserRole = styled.div`font-size: 13px; color: #9ca3af; font-weight: 600;`;
const SchoolName = styled.div`font-size: 12px; color: #b0b4c0; margin-top: 2px;`;

const Section = styled.div`margin-bottom: 16px;`;
const SectionLabel = styled.div`font-size: 11px; font-weight: 800; color: #b0b4c0; text-transform: uppercase; letter-spacing: 0.08em; padding: 0 4px; margin-bottom: 8px;`;
const MenuGroup = styled.div`
  background: rgba(255,255,255,.75); backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 18px; overflow: hidden;
`;
const MenuItem = styled.div`
  display: flex; align-items: center; gap: 12px;
  padding: 15px 16px; border-bottom: 1px solid rgba(0,0,0,.03);
  cursor: pointer; -webkit-tap-highlight-color: transparent;
  transition: background 0.15s;
  &:active { background: rgba(0,0,0,.02); }
  &:last-child { border-bottom: none; }
`;
const MIcon = styled.span`font-size: 20px; width: 28px; text-align: center;`;
const MLabel = styled.div`flex: 1; font-size: 14px; font-weight: 600; color: #374151;`;
const MChevron = styled.span`font-size: 16px; color: #d1d5db; font-weight: 300;`;
const MBadge = styled.span<{ $color: string }>`
  padding: 3px 10px; border-radius: 999px; font-size: 10px; font-weight: 800;
  background: ${(p) => p.$color}12; color: ${(p) => p.$color};
`;

/* ── Role Switcher ────────────────────────────────── */
const RoleSwitcher = styled.div`
  background: rgba(255,255,255,.75); backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 18px; overflow: hidden; margin-bottom: 18px;
`;
const RoleOption = styled.div<{ $active: boolean; $color: string }>`
  display: flex; align-items: center; gap: 12px;
  padding: 14px 16px; border-bottom: 1px solid rgba(0,0,0,.03);
  cursor: pointer; -webkit-tap-highlight-color: transparent;
  transition: all 0.2s;
  background: ${(p) => (p.$active ? `${p.$color}06` : "transparent")};
  &:last-child { border-bottom: none; }
  &:active { background: ${(p) => p.$color}10; }
`;
const RoleDot = styled.div<{ $color: string; $active: boolean }>`
  width: 38px; height: 38px; border-radius: 12px;
  background: ${(p) => p.$color}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 12px; flex-shrink: 0;
  transition: all 0.2s;
  ${(p) => p.$active && `box-shadow: 0 4px 16px ${p.$color}35; transform: scale(1.05);`}
`;
const RoleInfo = styled.div`flex: 1;`;
const RoleName = styled.div`font-size: 13px; font-weight: 700; color: #0d0d1a;`;
const RoleDesc = styled.div`font-size: 11px; color: #9ca3af; margin-top: 2px;`;
const CheckMark = styled.div<{ $visible: boolean; $color: string }>`
  width: 22px; height: 22px; border-radius: 999px;
  background: ${(p) => (p.$visible ? p.$color : "rgba(0,0,0,.04)")};
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; color: #fff;
  transition: all 0.2s;
  ${(p) => p.$visible && `box-shadow: 0 2px 8px ${p.$color}30;`}
`;

const ROLE_DESCRIPTIONS: Record<Role, string> = {
  pupil: "View own reading record and merits",
  parent: "View linked children's progress",
  ta: "Class-level access, limited actions",
  teacher: "Full class access, post to feed",
  super: "Multi-school trust-wide access",
};
const ROLE_ORDER: Role[] = ["pupil", "parent", "ta", "teacher", "super"];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, role, setRole } = useUser();

  return (
    <>
      <AppHeader title="Profile" showLogo />
      <Scroll>
        <Pad>
          <ProfileCard>
            <AvatarRing $color={user.color}>
              <BigAvatar $bg={user.color}>{user.initials}</BigAvatar>
            </AvatarRing>
            <UserName>{user.name}</UserName>
            <UserRole>{user.roleLabel}</UserRole>
            <SchoolName>{user.school}</SchoolName>
          </ProfileCard>

          <Section>
            <SectionLabel>Switch Role (Demo)</SectionLabel>
            <RoleSwitcher>
              {ROLE_ORDER.map((r) => {
                const p = DEMO_PROFILES[r];
                return (
                  <RoleOption key={r} $active={role === r} $color={p.color} onClick={() => setRole(r)}>
                    <RoleDot $color={p.color} $active={role === r}>{p.initials}</RoleDot>
                    <RoleInfo>
                      <RoleName>{p.name}</RoleName>
                      <RoleDesc>{ROLE_DESCRIPTIONS[r]}</RoleDesc>
                    </RoleInfo>
                    <MBadge $color={p.color}>{p.roleLabel}</MBadge>
                    <CheckMark $visible={role === r} $color={p.color}>{role === r ? "\u2713" : ""}</CheckMark>
                  </RoleOption>
                );
              })}
            </RoleSwitcher>
          </Section>

          {user.children && user.children.length > 0 && (
            <Section>
              <SectionLabel>Linked Children</SectionLabel>
              <MenuGroup>
                {user.children.map((c, i) => (
                  <MenuItem key={i}>
                    <RoleDot $color="#00b5ad" $active={false}>{c.initials}</RoleDot>
                    <RoleInfo><RoleName>{c.name}</RoleName><RoleDesc>{c.class}</RoleDesc></RoleInfo>
                    <MChevron>{"\u203A"}</MChevron>
                  </MenuItem>
                ))}
              </MenuGroup>
            </Section>
          )}

          {user.schools && user.schools.length > 0 && (
            <Section>
              <SectionLabel>Trust Schools</SectionLabel>
              <MenuGroup>
                {user.schools.map((s, i) => (
                  <MenuItem key={i}>
                    <MIcon>{"\u{1F3EB}"}</MIcon><MLabel>{s}</MLabel><MChevron>{"\u203A"}</MChevron>
                  </MenuItem>
                ))}
              </MenuGroup>
            </Section>
          )}

          <Section>
            <SectionLabel>Account</SectionLabel>
            <MenuGroup>
              <MenuItem><MIcon>{"\u{1F464}"}</MIcon><MLabel>Edit Profile</MLabel><MChevron>{"\u203A"}</MChevron></MenuItem>
              <MenuItem><MIcon>{"\u{1F514}"}</MIcon><MLabel>Notifications</MLabel><MChevron>{"\u203A"}</MChevron></MenuItem>
              <MenuItem><MIcon>{"\u{1F512}"}</MIcon><MLabel>Privacy & Security</MLabel><MChevron>{"\u203A"}</MChevron></MenuItem>
            </MenuGroup>
          </Section>

          {canManageSettings(role) && (
            <Section>
              <SectionLabel>School</SectionLabel>
              <MenuGroup>
                <MenuItem onClick={() => navigate("/modules/settings")}><MIcon>{"\u2699\uFE0F"}</MIcon><MLabel>School Settings</MLabel><MChevron>{"\u203A"}</MChevron></MenuItem>
                {isStaff(role) && <MenuItem><MIcon>{"\u{1F465}"}</MIcon><MLabel>Manage Staff</MLabel><MChevron>{"\u203A"}</MChevron></MenuItem>}
                {role === "super" && <MenuItem><MIcon>{"\u{1F4CA}"}</MIcon><MLabel>Data & Integrations</MLabel><MChevron>{"\u203A"}</MChevron></MenuItem>}
              </MenuGroup>
            </Section>
          )}

          <Section>
            <SectionLabel>Support</SectionLabel>
            <MenuGroup>
              <MenuItem><MIcon>{"\u2753"}</MIcon><MLabel>Help Centre</MLabel><MChevron>{"\u203A"}</MChevron></MenuItem>
              <MenuItem><MIcon>{"\u{1F4AC}"}</MIcon><MLabel>Contact Support</MLabel><MChevron>{"\u203A"}</MChevron></MenuItem>
            </MenuGroup>
          </Section>

          <Section>
            <MenuGroup>
              <MenuItem style={{ justifyContent: "center" }}>
                <MLabel style={{ color: "#ef4444", textAlign: "center", flex: "none", fontWeight: 700 }}>Sign Out</MLabel>
              </MenuItem>
            </MenuGroup>
          </Section>
        </Pad>
      </Scroll>
    </>
  );
}
