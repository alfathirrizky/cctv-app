import { Routes, Route } from "react-router-dom";
import ContactPages from "../pages/contactPages";
import ReportPages from "../pages/reportPages";
import MonitoringPages from "../pages/monitoringPages";
import HomePage from "../pages/homePage";
import MonitorViewPages from "../pages/monitorVIewPages";
import Login from "../pages/loginPages";
import FormReport from "../pages/formReportPages";


function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/cctv" element={<MonitoringPages />} />
      <Route path="/report" element={<ReportPages />} />
      <Route path="/contact" element={<ContactPages />} />
      <Route path="/monitor-view" element={<MonitorViewPages />} />
      <Route path="/login" element={<Login />} />
      <Route path="/form-report" element={<FormReport />} />
    </Routes>
  );
}

export default AppRoutes;