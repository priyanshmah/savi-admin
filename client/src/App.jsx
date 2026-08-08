import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { GlobalSearchModal } from "./components/layout/GlobalSearchModal";
import { NotificationPanel } from "./components/layout/NotificationPanel";

import { Login } from "./pages/Login";
import { DashboardHome } from "./pages/DashboardHome";
import { ProductsPage } from "./pages/ProductsPage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { JournalsPage } from "./pages/JournalsPage";
import { OrdersPage } from "./pages/OrdersPage";
import { ReturnsPage } from "./pages/ReturnsPage";
import { InventoryPage } from "./pages/InventoryPage";
import { CustomersPage } from "./pages/CustomersPage";
import { CouponsPage } from "./pages/CouponsPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { PaymentsPage } from "./pages/PaymentsPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { UserManagementPage } from "./pages/UserManagementPage";

function DashboardLayout() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  if (!user) {
    return <Login />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardHome onNavigate={(tab) => setActiveTab(tab)} />;
      case "products":
        return <ProductsPage />;
      case "collections":
        return <CollectionsPage />;
      case "journals":
        return <JournalsPage />;
      case "orders":
        return <OrdersPage />;
      case "returns":
        return <ReturnsPage />;
      case "inventory":
        return <InventoryPage />;
      case "customers":
        return <CustomersPage />;
      case "coupons":
        return <CouponsPage />;
      case "reviews":
        return <ReviewsPage />;
      case "payments":
        return <PaymentsPage />;
      case "analytics":
        return <AnalyticsPage />;
      case "settings":
        return <SettingsPage />;
      case "users":
        return <UserManagementPage />;
      default:
        return <DashboardHome onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex transition-colors duration-300">
      {/* Glassmorphic Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-72 flex flex-col min-w-0">
        <Header
          activeTab={activeTab}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          setIsMobileOpen={setIsMobileOpen}
        />

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {renderContent()}
        </main>
      </div>

      {/* Global Cmd+K Search Overlay */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={(tab) => {
          if (tab === "__open_search__") setIsSearchOpen(true);
          else setActiveTab(tab);
        }}
      />

      {/* Notifications Drawer */}
      <NotificationPanel
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DashboardLayout />
      </AuthProvider>
    </ThemeProvider>
  );
}
