import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from '../components/sidebar';
import AppRoutes from '../routes/AppRoutes'

function Layout() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <div className="flex">
      {!isLoginPage && <Sidebar />}
      <div className="flex-1">
        <AppRoutes />
      </div>
    </div>
  );
}
export default Layout;