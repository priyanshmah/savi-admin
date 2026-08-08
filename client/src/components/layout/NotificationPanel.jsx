import React from "react";
import { AlertTriangle, ShoppingBag, RotateCcw, ShieldAlert, CheckCircle, X } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Badge } from "../ui/Badge";

export function NotificationPanel({ isOpen, onClose }) {
  const notifications = [
    {
      id: 1,
      title: "Low Inventory Alert",
      desc: "Midnight Navy Silk Printed Kurti Set has only 2 units remaining in stock.",
      time: "10 mins ago",
      icon: AlertTriangle,
      badge: "danger",
    },
    {
      id: 2,
      title: "High Value Order Received",
      desc: "Order #ORD-2026-8893 placed by Kavita Reddy (₹49,018).",
      time: "45 mins ago",
      icon: ShoppingBag,
      badge: "gold",
    },
    {
      id: 3,
      title: "Return Request Submitted",
      desc: "Meera Nair requested a size replacement for Midnight Navy Kurti.",
      time: "2 hours ago",
      icon: RotateCcw,
      badge: "warning",
    },
    {
      id: 4,
      title: "System Backup Completed",
      desc: "Automated MongoDB database snapshot completed cleanly.",
      time: "6 hours ago",
      icon: CheckCircle,
      badge: "success",
    },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="System Notifications & Alerts" maxWidth="max-w-md">
      <div className="space-y-3">
        {notifications.map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.id}
              className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-start gap-3 hover:border-amber-500/30 transition-all"
            >
              <div className="p-2 rounded-xl bg-slate-800 text-amber-400 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-200">{n.title}</p>
                  <span className="text-[10px] text-slate-400">{n.time}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{n.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
