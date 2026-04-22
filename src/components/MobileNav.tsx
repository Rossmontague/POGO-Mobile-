import React from "react";
import styled from "styled-components";
import { useLocation } from "react-router-dom";

const Nav = styled.div`
  display: none; height: 56px; background: #1a1a2e;
  align-items: center; padding: 0 16px; gap: 10px;
  @media (max-width: 768px) { display: flex; }
`;
const Title = styled.span`font-size: 15px; font-weight: 700; color: #fff;`;

export default function MobileNav() {
  const loc = useLocation();
  const title = loc.pathname.includes("parents-evening") ? "Parents\u2019 Evening" : "POGO Progress";
  return <Nav><span style={{ fontSize: 18 }}>{"\u{1F4C5}"}</span><Title>{title}</Title></Nav>;
}
