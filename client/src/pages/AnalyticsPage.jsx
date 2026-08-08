import React from "react";
import { BarChart3, TrendingUp, MapPin, Users, ShoppingBag } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Card, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export function AnalyticsPage() {
  const cityData = [
    { city: "Mumbai", sales: 420000 },
    { city: "Delhi NCR", sales: 380000 },
    { city: "Kolkata", sales: 290000 },
    { city: "Bengaluru", sales: 260000 },
    { city: "Hyderabad", sales: 210000 },
    { city: "Surat", sales: 180000 },
  ];

  const salesByMonth = [
    { month: "Jan", revenue: 980000 },
    { month: "Feb", revenue: 1120000 },
    { month: "Mar", revenue: 1250000 },
    { month: "Apr", revenue: 1380000 },
    { month: "May", revenue: 1485000 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Deep Business Analytics & Intelligence</h2>
          <p className="text-xs text-slate-400">Geographic customer concentrations, sales curves & average basket sizes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Month by Month Revenue Growth */}
        <Card>
          <CardHeader title="Monthly Revenue Progression (2026)" subtitle="Steady growth in luxury ethnic demand" />
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByMonth}>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `₹${v / 100000}L`} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px" }} formatter={(v) => [`₹${v.toLocaleString()}`, "Revenue"]} />
                <Bar dataKey="revenue" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Indian Cities Breakdown */}
        <Card>
          <CardHeader title="Top Revenue Indian Cities" subtitle="Regional sales density across metro hubs" />
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityData} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={11} tickFormatter={(v) => `₹${v / 1000}k`} />
                <YAxis type="category" dataKey="city" stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px" }} formatter={(v) => [`₹${v.toLocaleString()}`, "City Revenue"]} />
                <Bar dataKey="sales" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
