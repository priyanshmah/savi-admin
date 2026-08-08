import React, { useState, useEffect } from "react";
import { ShoppingBag, Printer, Truck, FileText, CheckCircle2, Clock, RotateCcw, AlertTriangle } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Select } from "../components/ui/Input";
import { Toast } from "../components/ui/Toast";
import { InvoiceModal } from "../components/orders/InvoiceModal";
import { ShippingLabelModal } from "../components/orders/ShippingLabelModal";
import { apiRequest } from "../services/api";

export function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [shippingLabelOrder, setShippingLabelOrder] = useState(null);
  const [toast, setToast] = useState(null);

  const fetchOrders = () => {
    setLoading(true);
    apiRequest("/orders")
      .then((res) => {
        setOrders(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = (id, newStatus) => {
    apiRequest(`/orders/${id}/status`, "PUT", { shippingStatus: newStatus }).then(() => {
      setToast({ type: "success", message: `Order status updated to ${newStatus}` });
      fetchOrders();
      if (selectedOrder) {
        setSelectedOrder((prev) => ({ ...prev, shippingStatus: newStatus }));
      }
    });
  };

  const getStatusBadge = (status) => {
    const map = {
      Pending: "warning",
      Confirmed: "info",
      Packed: "purple",
      Shipped: "info",
      Delivered: "success",
      Cancelled: "danger",
      Returned: "danger",
      Refunded: "danger",
    };
    return <Badge variant={map[status] || "default"}>{status}</Badge>;
  };

  const columns = [
    {
      header: "Order #",
      accessor: "orderNumber",
      cell: (row) => (
        <div>
          <p className="font-mono font-bold text-amber-300 text-xs">{row.orderNumber}</p>
          <p className="text-[10px] text-slate-400">{new Date(row.createdAt || Date.now()).toLocaleDateString()}</p>
        </div>
      ),
    },
    {
      header: "Customer",
      accessor: "customer",
      cell: (row) => (
        <div>
          <p className="font-bold text-slate-100 text-xs">{row.customer?.name}</p>
          <p className="text-[10px] text-slate-400">{row.shippingAddress?.city}, {row.shippingAddress?.state}</p>
        </div>
      ),
    },
    {
      header: "Total Amount",
      accessor: "totalAmount",
      cell: (row) => (
        <div>
          <p className="font-extrabold text-slate-100 font-mono text-xs">₹{row.totalAmount?.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-400 font-semibold">{row.paymentMethod} • {row.paymentStatus}</span>
        </div>
      ),
    },
    {
      header: "Shipping Status",
      accessor: "shippingStatus",
      cell: (row) => getStatusBadge(row.shippingStatus),
    },
    {
      header: "Courier & AWB",
      accessor: "trackingNumber",
      cell: (row) => (
        <div>
          <p className="text-xs font-semibold text-slate-300">{row.courierPartner}</p>
          <p className="text-[10px] text-slate-500 font-mono">{row.trackingNumber || "Unassigned"}</p>
        </div>
      ),
    },
    {
      header: "Quick Actions",
      sortable: false,
      cell: (row) => (
        <div className="flex items-center gap-1.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedOrder(row);
              setIsDetailOpen(true);
            }}
          >
            Manage Order
          </Button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setInvoiceOrder(row);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800"
            title="Print Tax Invoice"
          >
            <Printer className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShippingLabelOrder(row);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-sky-400 hover:bg-slate-800"
            title="Courier Shipping Label"
          >
            <Truck className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Orders & Fulfillment Control</h2>
          <p className="text-xs text-slate-400">Track incoming sales, generate GST invoices & dispatches</p>
        </div>
      </div>

      {/* Orders Data Table */}
      <DataTable
        columns={columns}
        data={orders}
        searchKey="orderNumber"
        searchPlaceholder="Search order number, customer name or city..."
        filterOptions={[
          { label: "Pending", value: "Pending" },
          { label: "Packed", value: "Packed" },
          { label: "Shipped", value: "Shipped" },
          { label: "Delivered", value: "Delivered" },
        ]}
        onRowClick={(row) => {
          setSelectedOrder(row);
          setIsDetailOpen(true);
        }}
      />

      {/* Order Detail Drawer Modal */}
      <Modal isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} title={`Order Summary — ${selectedOrder?.orderNumber}`} maxWidth="max-w-3xl">
        {selectedOrder && (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <p className="text-xs text-slate-400">Update Dispatch Status</p>
                <div className="flex gap-2 mt-2">
                  {["Pending", "Packed", "Shipped", "Delivered"].map((st) => (
                    <Button
                      key={st}
                      variant={selectedOrder.shippingStatus === st ? "primary" : "secondary"}
                      size="sm"
                      onClick={() => handleUpdateStatus(selectedOrder._id, st)}
                    >
                      {st}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setInvoiceOrder(selectedOrder)}>
                  <Printer className="w-4 h-4" /> Print Invoice
                </Button>
                <Button variant="gold" size="sm" onClick={() => setShippingLabelOrder(selectedOrder)}>
                  <Truck className="w-4 h-4" /> Shipping Label
                </Button>
              </div>
            </div>

            {/* Line Items */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">Ordered Products</h3>
              {selectedOrder.items?.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=150"}
                      alt={item.productName}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-bold text-xs text-slate-100">{item.productName}</p>
                      <p className="text-[10px] text-slate-400">SKU: {item.sku} • Color: {item.color || "Standard"} • Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-bold text-amber-300 font-mono text-xs">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">Fulfillment Timeline</h3>
              <div className="space-y-2 pl-4 border-l-2 border-slate-800">
                {selectedOrder.timeline?.map((t, idx) => (
                  <div key={idx} className="relative pb-2">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-4 ring-slate-950" />
                    <p className="font-bold text-xs text-slate-200">{t.title}</p>
                    <p className="text-[11px] text-slate-400">{t.description || t.status}</p>
                    <p className="text-[9px] text-slate-500">{new Date(t.timestamp).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Invoice Modal */}
      <InvoiceModal isOpen={!!invoiceOrder} onClose={() => setInvoiceOrder(null)} order={invoiceOrder} />

      {/* Shipping Label Modal */}
      <ShippingLabelModal isOpen={!!shippingLabelOrder} onClose={() => setShippingLabelOrder(null)} order={shippingLabelOrder} />
    </div>
  );
}
