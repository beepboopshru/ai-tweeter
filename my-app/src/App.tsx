import { BrowserRouter, Routes, Route } from "react-router";
import AppLayout from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/DashboardPage";
import EditorPage from "@/pages/EditorPage";
import CalendarPage from "@/pages/CalendarPage";
import VoiceSettingsPage from "@/pages/VoiceSettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="editor" element={<EditorPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="settings" element={<VoiceSettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
