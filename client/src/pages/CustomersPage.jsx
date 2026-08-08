import React, { useState, useEffect } from "react";
import { Users, Crown, Star, Phone, Mail, MapPin } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { apiRequest } from "../services/api";

export function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [selectedCust, setSelectedCust] = useState(null);

  useEffect(() => {
    apiRequest("/customers").then((res) => setCustomers(res)).catch(() => {});
  }, []);

  const columns = [
    {
      header: "Customer",
      accessor: "name",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"}
            alt={row.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-500/30"
          />
          <div>
            <p className="font-bold text-slate-100 text-xs">{row.name}</p>
            <p className="text-[10px] text-slate-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Location",
      accessor: "city",
      cell: (row) => (
        <span className="text-xs text-slate-300">
          {row.city}, {row.state}
        </span>
      ),
    },
    {
      header: "Lifetime Value (LTV)",
      accessor: "lifetimeValue",
      cell: (row) => (
        <div>
          <p className="font-extrabold text-amber-300 font-mono text-xs">₹{row.lifetimeValue?.toLocaleString()}</p>
          <p className="text-[10px] text-slate-400">{row.totalOrders} Orders Placed</p>
        </div>
      ),
    },
    {
      header: "Segment",
      accessor: "segment",
      cell: (row) => (
        <Badge variant={row.segment === "VIP" ? "gold" : row.segment === "Blacklisted" ? "danger" : "info"}>
          {row.segment === "VIP" ? "👑 VIP Tier" : row.segment}
        </Badge>
      ),
    },
    {
      header: "Loyalty Points",
      accessor: "loyaltyPoints",
      cell: (row) => <span className="font-bold text-emerald-400 font-mono text-xs">{row.loyaltyPoints || 100} pts</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Customer Relationship & CRM Portal</h2>
          <p className="text-xs text-slate-400">Manage VIP clients, lifetime order values, segmentations & notes</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={customers}
        searchKey="name"
        searchPlaceholder="Search customer name, email or city..."
        onRowClick={(row) => setSelectedCust(row)}
      />

      <Modal isOpen={!!selectedCust} onClose={() => setSelectedCust(null)} title={`Customer Profile — ${selectedCust?.name}`}>
        {selectedCust && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <img
                src={selectedCust.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"}
                alt={selectedCust.name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-amber-500"
              />
              <div>
                <h3 className="font-bold text-slate-100 text-lg">{selectedCust.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="gold">{selectedCust.segment} Segment</Badge>
                  <span className="text-xs text-amber-300 font-mono font-bold">LTV: ₹{selectedCust.lifetimeValue?.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs space-y-2">
              <p className="text-slate-300"><strong>Email:</strong> {selectedCust.email}</p>
              <p className="text-slate-300"><strong>Phone:</strong> {selectedCust.phone}</p>
              <p className="text-slate-300"><strong>Location:</strong> {selectedCust.city}, {selectedCust.state}</p>
              <p className="text-slate-300"><strong>Internal Notes:</strong> {selectedCust.notes || "High priority client."}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
