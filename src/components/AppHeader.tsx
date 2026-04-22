import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  padding-top: calc(14px + var(--sat));
  background: linear-gradient(135deg, #0f0f1e 0%, #1a1a36 100%);
  flex-shrink: 0;
  min-height: calc(58px + var(--sat));
  position: relative;
  overflow: hidden;
  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0,181,173,.3), transparent);
  }
`;
const BackBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,.12);
  background: rgba(255,255,255,.08);
  backdrop-filter: blur(8px);
  color: #fff;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
  transition: all 0.15s;
  &:active { background: rgba(255,255,255,.16); transform: scale(0.92); }
`;
const Tiles = styled.div`display: flex; gap: 3px;`;
const Tile = styled.div<{ $bg: string }>`
  width: 24px; height: 24px; border-radius: 6px; display: flex;
  align-items: center; justify-content: center; font-weight: 800;
  font-size: 11px; color: #fff; background: ${(p) => p.$bg};
  box-shadow: 0 2px 8px ${(p) => p.$bg}40;
`;
const Title = styled.span`
  font-size: 18px;
  font-weight: 800;
  color: #fff;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  letter-spacing: -0.02em;
`;
const Actions = styled.div`display: flex; gap: 8px; align-items: center;`;
const ActionBtn = styled.button`
  width: 36px; height: 36px; border-radius: 12px;
  border: 1px solid rgba(255,255,255,.12);
  background: rgba(255,255,255,.08);
  backdrop-filter: blur(8px);
  color: #fff; font-size: 17px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; flex-shrink: 0;
  transition: all 0.15s;
  &:active { background: rgba(255,255,255,.16); transform: scale(0.92); }
`;

interface Props {
  title: string;
  showBack?: boolean;
  showLogo?: boolean;
  rightAction?: React.ReactNode;
}

export default function AppHeader({ title, showBack, showLogo, rightAction }: Props) {
  const navigate = useNavigate();

  return (
    <Header>
      {showBack && <BackBtn onClick={() => navigate(-1)}>{"\u2039"}</BackBtn>}
      {showLogo && (
        <Tiles>
          <Tile $bg="#00b5ad">P</Tile>
          <Tile $bg="#f97316">O</Tile>
          <Tile $bg="#22c55e">G</Tile>
          <Tile $bg="#00b5ad">O</Tile>
        </Tiles>
      )}
      <Title>{title}</Title>
      {rightAction && <Actions>{rightAction}</Actions>}
    </Header>
  );
}

export { ActionBtn };
