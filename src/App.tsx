import React from "react";
import { Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import HomePage from "./pages/HomePage";
import ModulesPage from "./pages/ModulesPage";
import ReadingPage from "./pages/ReadingPage";
import ActivityPage from "./pages/ActivityPage";
import ProfilePage from "./pages/ProfilePage";
import MeritsPage from "./pages/modules/MeritsPage";
import ParentsEveningPage from "./pages/modules/ParentsEveningPage";
import FeedPage from "./pages/modules/FeedPage";
import GenericModulePage from "./pages/modules/GenericModulePage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Bottom-tab pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/modules" element={<ModulesPage />} />
        <Route path="/reading" element={<ReadingPage />} />
        <Route path="/activity" element={<ActivityPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* Module-specific pages (accessed from Modules grid) */}
        <Route path="/modules/merits" element={<MeritsPage />} />
        <Route path="/modules/parents-evening" element={<ParentsEveningPage />} />
        <Route path="/modules/feed" element={<FeedPage />} />
        <Route path="/modules/:moduleId" element={<GenericModulePage />} />
      </Route>
    </Routes>
  );
}
