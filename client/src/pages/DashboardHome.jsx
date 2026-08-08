import React, { useState, useEffect } from "react";
import {
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  Clock,
  CheckCircle2,
  RotateCcw,
  AlertTriangle,
  Users,
  Eye,
  ArrowUpRight,
  Sparkles,
  ChevronRight,
  PackageCheck
} from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Card, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { apiRequest } from "../services/api";

export function DashboardHome({ onNavigate }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/analytics/dashboard")
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const kpis = data?.kpis || {
    todaysSales: 91468,
    monthlyRevenue: 1485000,
    totalOrders: 284,
    pendingOrders: 18,
    deliveredOrders: 254,
    returnedOrders: 12,
    inventoryStatus: "Optimal",
    lowStockAlerts: 2,
    visitorsToday: 14820,
    conversionRate: 3.42,
  };

  const revenueGraph = data?.revenueGraph || [
    { name: "Mon", sales: 120000, orders: 14 },
    { name: "Tue", sales: 145000, orders: 19 },
    { name: "Wed", sales: 110000, orders: 12 },
    { name: "Thu", sales: 190000, orders: 24 },
    { name: "Fri", sales: 240000, orders: 31 },
    { name: "Sat", sales: 310000, orders: 42 },
    { name: "Sun", sales: 370000, orders: 48 },
  ];

  const categoryShare = data?.categoryShare || [
    { name: "Saree", value: 45 },
    { name: "Lehenga", value: 25 },
    { name: "Anarkali", value: 15 },
    { name: "Kurti Set", value: 10 },
    { name: "Dupatta", value: 5 },
  ];

  const COLORS = ["#f59e0b", "#e11d48", "#8b5cf6", "#06b6d4", "#10b981"];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="glass-card rounded-3xl p-6 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="gold">LIVE SAVI OPS</Badge>
            <span className="text-xs text-amber-400 font-semibold">• Store Active</span>
          </div>
          <h2 className="text-2xl font-extrabold font-serif text-slate-100 mt-2">
            Welcome back to SAVI Admin Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Real-time insights across Indian ethnic sarees, lehengas, inventory levels, order dispatches & revenue performance.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="primary" onClick={() => onNavigate("products")}>
            <ShoppingBag className="w-4 h-4" /> Manage Catalog
          </Button>
          <Button variant="secondary" onClick={() => onNavigate("orders")}>
            <PackageCheck className="w-4 h-4" /> Process Orders
          </Button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Today's Sales */}
        <Card className="p-4 border-amber-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Sales</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-amber-300 mt-3 font-mono">₹{kpis.todaysSales.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-0.5 mt-1">
            <ArrowUpRight className="w-3 h-3" /> +18.4% vs yesterday
          </span>
        </Card>

        {/* Monthly Revenue */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Monthly Rev</span>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-emerald-300 mt-3 font-mono">₹{(kpis.monthlyRevenue / 100000).toFixed(2)}L</p>
          <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-0.5 mt-1">
            <ArrowUpRight className="w-3 h-3" /> Target 92% Achieved
          </span>
        </Card>

        {/* Total Orders */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Orders</span>
            <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-slate-100 mt-3 font-mono">{kpis.totalOrders}</p>
          <span className="text-[10px] text-slate-400 mt-1">Lifetime fulfilled</span>
        </Card>

        {/* Pending Orders */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pending</span>
            <div className="p-2 rounded-xl bg-yellow-500/20 text-yellow-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-yellow-300 mt-3 font-mono">{kpis.pendingOrders}</p>
          <span className="text-[10px] text-yellow-400 font-semibold mt-1">Requires Dispatch</span>
        </Card>

        {/* Delivered Orders */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Delivered</span>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-emerald-400 mt-3 font-mono">{kpis.deliveredOrders}</p>
          <span className="text-[10px] text-emerald-400 font-semibold mt-1">98.2% On-time</span>
        </Card>

        {/* Returned Orders */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Returns</span>
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
              <RotateCcw className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-rose-400 mt-3 font-mono">{kpis.returnedOrders}</p>
          <span className="text-[10px] text-rose-400 font-semibold mt-1">Low 1.8% rate</span>
        </Card>
      </div>

      {/* Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales & Revenue Curve Chart */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Weekly Revenue & Order Trends"
            subtitle="Live breakdown of sales volume and order counts"
            action={<Badge variant="gold">₹ INR</Badge>}
          />
          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueGraph}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px", color: "#fff" }}
                  formatter={(val) => [`₹${val.toLocaleString()}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="sales" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#salesGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category Share Chart */}
        <Card>
          <CardHeader title="Category Breakdown" subtitle="Share of sales volume by ethnic category" />
          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryShare} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                  {categoryShare.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
            {categoryShare.map((cat, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                <span className="text-slate-300 font-medium">{cat.name} ({cat.value}%)</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Action Tickers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inventory Alert Banner */}
        <Card className="border-rose-500/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <h3 className="font-bold text-slate-100 text-sm">Low Stock Alerts (2 Products)</h3>
            </div>
            <Button variant="outline" size="sm" onClick={() => onNavigate("inventory")}>
              View Inventory
            </Button>
          </div>
          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-200">Midnight Navy Silk Printed Kurti Set</p>
                <p className="text-[10px] text-slate-400">SKU: SAVI-KUR-NVY-S • Size S</p>
              </div>
              <Badge variant="danger">2 Units Left</Badge>
            </div>
          </div>
        </Card>

        {/* Live Visitor & Conversion Stat */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-sky-400" />
              <h3 className="font-bold text-slate-100 text-sm">Traffic & Conversion</h3>
            </div>
            <Badge variant="info">3.42% Conv Rate</Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Visitors Today</span>
              <p className="text-lg font-extrabold text-sky-300 font-mono mt-1">14,820</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Average Order Value</span>
              <p className="text-lg font-extrabold text-amber-300 font-mono mt-1">₹18,450</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
