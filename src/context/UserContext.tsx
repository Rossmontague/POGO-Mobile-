import React, { createContext, useContext, useState, useCallback } from "react";

/* ── Role definitions ─────────────────────────────── */
export type Role = "pupil" | "parent" | "ta" | "teacher" | "super";

export interface UserProfile {
  role: Role;
  name: string;
  initials: string;
  school: string;
  /** For pupil/parent: which child(ren) they see */
  children?: { name: string; initials: string; class: string }[];
  /** For TA/Teacher: assigned class(es) */
  classes?: string[];
  /** For super: list of schools */
  schools?: string[];
  color: string;
  roleLabel: string;
}

/* ── Demo profiles for each role ──────────────────── */
export const DEMO_PROFILES: Record<Role, UserProfile> = {
  pupil: {
    role: "pupil",
    name: "Emily Jones",
    initials: "EJ",
    school: "Oakwood Primary School",
    color: "#00b5ad",
    roleLabel: "Pupil",
  },
  parent: {
    role: "parent",
    name: "Mrs Jones",
    initials: "MJ",
    school: "Oakwood Primary School",
    children: [
      { name: "Emily Jones", initials: "EJ", class: "Class 4" },
      { name: "Tom Jones", initials: "TJ", class: "Class 1" },
    ],
    color: "#8b5cf6",
    roleLabel: "Parent",
  },
  ta: {
    role: "ta",
    name: "Lisa Chen",
    initials: "LC",
    school: "Oakwood Primary School",
    classes: ["Class 4"],
    color: "#f97316",
    roleLabel: "Teaching Assistant",
  },
  teacher: {
    role: "teacher",
    name: "Sarah Mitchell",
    initials: "SM",
    school: "Oakwood Primary School",
    classes: ["Class 4", "Class 5"],
    color: "#e74c8b",
    roleLabel: "Teacher",
  },
  super: {
    role: "super",
    name: "James Harper",
    initials: "JH",
    school: "Oakwood Academy Trust",
    schools: ["Oakwood Primary", "Elm Park Primary", "Riverside Academy"],
    classes: ["All Classes"],
    color: "#3b82f6",
    roleLabel: "Trust Admin",
  },
};

/* ── Permission helpers ───────────────────────────── */
export function canAccessModule(role: Role, moduleId: string): boolean {
  const PUPIL_MODULES = ["reading", "merits"];
  const PARENT_MODULES = ["reading", "merits", "parents-evening", "parent-portal", "feed", "clubs"];
  const TA_MODULES = ["dashboard", "timeline", "observations", "curriculum", "assessment", "reading", "merits", "feed", "parents-evening", "pupil-collection"];
  const TEACHER_MODULES = [...TA_MODULES, "parent-portal", "clubs", "reports", "settings", "lms"];
  // Super can access everything

  switch (role) {
    case "pupil": return PUPIL_MODULES.includes(moduleId);
    case "parent": return PARENT_MODULES.includes(moduleId);
    case "ta": return TA_MODULES.includes(moduleId);
    case "teacher": return TEACHER_MODULES.includes(moduleId);
    case "super": return true;
  }
}

export function canAwardMerits(role: Role): boolean {
  return role === "ta" || role === "teacher" || role === "super";
}

export function canConfirmCollection(role: Role): boolean {
  return role === "teacher" || role === "super";
}

export function canPostToFeed(role: Role): boolean {
  return role === "teacher" || role === "super";
}

export function canManageSettings(role: Role): boolean {
  return role === "teacher" || role === "super";
}

export function isStaff(role: Role): boolean {
  return role === "ta" || role === "teacher" || role === "super";
}

/* ── Context ──────────────────────────────────────── */
interface UserContextValue {
  user: UserProfile;
  role: Role;
  setRole: (role: Role) => void;
}

const UserContext = createContext<UserContextValue>({
  user: DEMO_PROFILES.teacher,
  role: "teacher",
  setRole: () => {},
});

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role>("teacher");

  const setRole = useCallback((r: Role) => {
    setRoleState(r);
  }, []);

  const user = DEMO_PROFILES[role];

  return (
    <UserContext.Provider value={{ user, role, setRole }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
