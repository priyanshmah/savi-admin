import React from "react";
import { Search, Bell, Sun, Moon, Menu, Command } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../ui/Button";

export function Header({
  activeTab,
  onOpenSearch,
  onOpenNotifications,
  setIsMobileOpen,
  unreadCount = 3,
}) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  const titles = {
    dashboard: "Dashboard Overview",
    products: "Product Catalog Management",
    collections: "Collections & Categories",
    journals: "SAVI Journal & Editorial CMS",
    orders: "Orders & Fulfillment",
    returns: "Returns & Refund Requests",
    inventory: "Warehouse & Stock Management",
    customers: "Customer CRM & Segments",
    coupons: "Promotions & Coupon Codes",
    reviews: "Customer Ratings & Reviews",
    payments: "Payments, Tax & GST Logs",
    analytics: "Business Analytics & Intelligence",
    settings: "Global Store Settings",
    users: "Team Management & Audit Logs",
  };

  return (
    <header className="sticky top-0 z-30 h-20 glass-panel border-b border-slate-800/80 px-4 sm:px-8 flex items-center justify-between">
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 lg:hidden"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            {titles[activeTab] || "SAVI Admin"}
          </h2>
          <p className="text-xs text-slate-400 hidden sm:block">
            Real-time management for SAVI Ethnic Wear & Accessories
          </p>
        </div>
      </div>

      {/* Right: Cmd+K Search, Theme Toggle, Notification Bell */}
      <div className="flex items-center gap-3">
        {/* Cmd+K Search Trigger */}
        <button
          onClick={onOpenSearch}
          className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-100 text-slate-400 border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:border-amber-500/50 transition-all text-xs"
        >
          <Search className="w-4 h-4 text-slate-400" />
          <span>Search products, orders, customers...</span>
          <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-800 dark:bg-slate-800 light:bg-slate-200 text-[10px] font-bold text-amber-400">
            <Command className="w-2.5 h-2.5" /> K
          </span>
        </button>

        {/* Mobile Search Button */}
        <button
          onClick={onOpenSearch}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 md:hidden"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Dark/Light Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-amber-400 border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:scale-105 transition-transform"
          title="Toggle Theme"
        >
          {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>

        {/* Real-time Notifications Bell */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2.5 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-300 border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:text-white transition-colors"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-amber-500 ring-4 ring-slate-950 animate-pulse" />
          )}
        </button>
      </div>
    </header>
  );
}
