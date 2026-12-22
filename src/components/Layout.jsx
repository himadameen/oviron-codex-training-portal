import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { loadSessionFromFirebase } from "../utils/storage";

const pageTitles = {
  "/": "Dashboard",
  "/topics": "Training Topics",
  "/demo/cart": "Shopping Cart Demo",
  "/quiz": "Quiz",
  "/results": "Results",
};

function resolveTitle(pathname) {
  if (pathname.startsWith("/topics/")) return "Training Topics";
  return pageTitles[pathname] || "Dashboard";
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    loadSessionFromFirebase();
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-main">
        <Header
          breadcrumb={resolveTitle(location.pathname)}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}