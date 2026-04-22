import styled, { css } from "styled-components";

/* ── Buttons ───────────────────────────────────────── */
export const Button = styled.button<{ $variant?: "primary" | "accent" | "danger" | "ghost" | "success"; $small?: boolean }>`
  display: inline-flex; align-items: center; gap: 6px;
  padding: ${(p) => (p.$small ? "5px 10px" : "7px 14px")};
  border: 1.5px solid ${(p) => p.theme.colors.border};
  border-radius: ${(p) => p.theme.radii.md};
  background: #fff; font-size: ${(p) => (p.$small ? "11px" : "12px")};
  font-weight: 600; color: ${(p) => p.theme.colors.textSecondary};
  cursor: pointer; white-space: nowrap;
  box-shadow: ${(p) => p.theme.shadows.sm};
  font-family: inherit; transition: all .15s;
  &:hover { background: #f8fafc; border-color: #b8c0cc; }
  ${(p) => p.$variant === "primary" && css`background: ${p.theme.colors.primary}; color: #fff; border-color: ${p.theme.colors.primary}; &:hover { background: ${p.theme.colors.primaryHover}; }`}
  ${(p) => p.$variant === "accent" && css`background: ${p.theme.colors.accent}; color: #fff; border-color: ${p.theme.colors.accent}; &:hover { background: ${p.theme.colors.accentHover}; }`}
  ${(p) => p.$variant === "danger" && css`background: ${p.theme.colors.danger}; color: #fff; border-color: ${p.theme.colors.danger}; &:hover { background: #dc2626; }`}
  ${(p) => p.$variant === "success" && css`background: ${p.theme.colors.success}; color: #fff; border-color: ${p.theme.colors.success}; &:hover { background: #16a34a; }`}
  ${(p) => p.$variant === "ghost" && css`background: transparent; border-color: transparent; box-shadow: none; &:hover { background: #f3f4f6; }`}
`;

/* ── Badge / Status ────────────────────────────────── */
export const Badge = styled.span<{ $status: "draft" | "scheduled" | "sent" | "live" }>`
  display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 10px; border-radius: 999px;
  font-size: 11px; font-weight: 700;
  text-transform: uppercase; letter-spacing: .04em;
  ${(p) => p.$status === "draft" && css`background: #f3f4f6; color: #6b7280; border: 1px solid #e5e7eb;`}
  ${(p) => p.$status === "scheduled" && css`background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe;`}
  ${(p) => p.$status === "sent" && css`background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0;`}
  ${(p) => p.$status === "live" && css`background: #fef2f2; color: #dc2626; border: 1px solid #fecaca;`}
`;

/* ── Page chrome ───────────────────────────────────── */
export const ModuleTopbar = styled.div`
  background: #fff; border-bottom: 1px solid ${(p) => p.theme.colors.border};
  padding: 14px 28px; display: flex; align-items: center; gap: 10px;
`;
export const TopbarTitle = styled.span`font-size: 17px; font-weight: 800; color: ${(p) => p.theme.colors.textPrimary}; letter-spacing: -.01em;`;
export const ContentWrap = styled.div`padding: 24px 28px; @media(max-width:768px){padding:16px;}`;
export const PageHeader = styled.div`
  display: flex; align-items: center; gap: 10px;
  background: #fff; border-radius: 12px; padding: 14px 20px;
  margin-bottom: 16px; box-shadow: ${(p) => p.theme.shadows.md};
  flex-wrap: wrap; border: 1px solid rgba(0,0,0,.04);
`;
export const PageTitle = styled.span`font-size: 20px; font-weight: 800; color: ${(p) => p.theme.colors.textPrimary};`;
export const ActBar = styled.div`display: flex; align-items: center; gap: 8px; margin-left: auto; flex-wrap: wrap;`;

/* ── Summary cards ─────────────────────────────────── */
export const SumStrip = styled.div`display: flex; gap: 14px; margin-bottom: 20px; flex-wrap: wrap;`;
export const SumCard = styled.div<{ $accent?: string }>`
  background: #fff; border-radius: 14px; padding: 16px 20px 16px 18px;
  box-shadow: ${(p) => p.theme.shadows.lg}; flex: 1; min-width: 140px;
  display: flex; flex-direction: column; gap: 4px; position: relative;
  border: 1px solid rgba(0,0,0,.05);
  &::before { content:''; position:absolute; left:0; top:14px; bottom:14px;
    width:3px; border-radius:99px; background: ${(p) => p.$accent || p.theme.colors.accent}; }
`;
export const SumLabel = styled.div`font-size: 11px; color: #9ca3af; font-weight: 500;`;
export const SumValue = styled.div`font-size: 30px; font-weight: 800; color: #111827; font-variant-numeric: tabular-nums;`;
export const SumCaption = styled.div`font-size: 11px; color: #9ca3af;`;

/* ── Panel / Card ──────────────────────────────────── */
export const Panel = styled.div`
  background: #fff; border-radius: 12px; box-shadow: ${(p) => p.theme.shadows.card};
  margin-bottom: 16px; overflow: hidden; border: 1px solid rgba(0,0,0,.04);
`;

/* ── Table ─────────────────────────────────────────── */
export const Table = styled.table`width: 100%; border-collapse: collapse; font-size: 13px;`;
export const Th = styled.th`
  text-align: left; padding: 12px 18px; font-size: 11px; font-weight: 700;
  text-transform: uppercase; letter-spacing: .06em; color: #9ca3af;
  border-bottom: 1px solid #f3f4f6; background: #fafbfc;
`;
export const Td = styled.td`padding: 12px 18px; border-bottom: 1px solid #f3f4f6; color: #1f2937; vertical-align: middle;`;
export const Tr = styled.tr<{ $clickable?: boolean }>`
  ${(p) => p.$clickable && css`cursor: pointer; &:hover td { background: #fef7fa; }`}
  &:last-child td { border-bottom: none; }
`;

/* ── Section tabs ──────────────────────────────────── */
export const TabStrip = styled.div`display: flex; gap: 6px; margin-bottom: 20px; flex-wrap: wrap;`;
export const Tab = styled.div<{ $active: boolean }>`
  padding: 9px 18px; border: 1.5px solid ${(p) => (p.$active ? p.theme.colors.primary : p.theme.colors.border)};
  border-radius: 8px; background: ${(p) => (p.$active ? p.theme.colors.primary : "#fff")};
  font-size: 13px; font-weight: 600; color: ${(p) => (p.$active ? "#fff" : p.theme.colors.textTertiary)};
  cursor: pointer; transition: all .15s; display: flex; align-items: center; gap: 6px;
  &:hover { border-color: ${(p) => p.theme.colors.primary}; color: ${(p) => (p.$active ? "#fff" : p.theme.colors.primary)}; }
`;

/* ── Form ──────────────────────────────────────────── */
export const FormPanel = styled.div`
  background: #fff; border-radius: 12px; padding: 20px 24px;
  margin-bottom: 16px; box-shadow: ${(p) => p.theme.shadows.card};
  border-top: 3px solid ${(p) => p.theme.colors.accent};
`;
export const FormGrid = styled.div`display: grid; grid-template-columns: repeat(auto-fill,minmax(220px,1fr)); gap: 14px; margin-bottom: 14px;`;
export const FieldGroup = styled.div`display: flex; flex-direction: column; gap: 4px;
  label { font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: .05em; }
  input, textarea, select { padding: 8px 10px; border: 1.5px solid #d1d5db; border-radius: 8px;
    font-size: 13px; color: #1f2937; background: #fff; outline: none; width: 100%;
    transition: border-color .15s; font-family: inherit;
    &:focus { border-color: ${(p) => p.theme.colors.accent}; }
  }
  textarea { resize: vertical; min-height: 80px; }
`;

/* ── Misc ──────────────────────────────────────────── */
export const BackBtn = styled.button`
  width: 32px; height: 32px; border: 1.5px solid #d1d5db; border-radius: 8px;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  background: #fff; color: #374151; font-size: 16px; flex-shrink: 0;
`;
export const Avatar = styled.div<{ $bg?: string; $size?: number }>`
  width: ${(p) => p.$size || 40}px; height: ${(p) => p.$size || 40}px;
  border-radius: 50%; background: ${(p) => p.$bg || p.theme.colors.accent};
  color: #fff; display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: ${(p) => ((p.$size || 40) * 0.33)}px; flex-shrink: 0;
`;
export const DateChip = styled.div<{ $active: boolean }>`
  padding: 8px 16px; border: 1.5px solid ${(p) => (p.$active ? p.theme.colors.accent : p.theme.colors.border)};
  border-radius: 10px; background: ${(p) => (p.$active ? p.theme.colors.accent : "#fff")};
  color: ${(p) => (p.$active ? "#fff" : p.theme.colors.textTertiary)};
  font-size: 12px; font-weight: 600; cursor: pointer; text-align: center;
  transition: all .15s;
  &:hover { border-color: ${(p) => p.theme.colors.accent}; color: ${(p) => (p.$active ? "#fff" : p.theme.colors.accent)}; }
`;
export const NotifBanner = styled.div<{ $type: "info" | "success" | "warning" | "live" }>`
  display: flex; align-items: center; gap: 12px; padding: 12px 18px;
  border-radius: 10px; margin-bottom: 12px; font-size: 13px; font-weight: 600;
  ${(p) => p.$type === "info" && css`background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8;`}
  ${(p) => p.$type === "success" && css`background: #f0fdf4; border: 1px solid #bbf7d0; color: #16a34a;`}
  ${(p) => p.$type === "warning" && css`background: #fff7ed; border: 1px solid #fed7aa; color: #c2410c;`}
  ${(p) => p.$type === "live" && css`background: #fef2f2; border: 1px solid #fecaca; color: #dc2626;`}
`;
