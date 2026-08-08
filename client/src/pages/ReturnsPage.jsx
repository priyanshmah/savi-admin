import React, { useState, useEffect } from "react";
import { RotateCcw, CheckCircle, XCircle, ArrowRightLeft, Image } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Toast } from "../components/ui/Toast";
import { apiRequest } from "../services/api";

export function ReturnsPage() {
  const [returns, setReturns] = useState([]);
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    apiRequest("/returns").then((res) => setReturns(res)).catch(() => {});
  }, []);

  const handleUpdateStatus = (id, newStatus) => {
    apiRequest(`/returns/${id}`, "PUT", { status: newStatus }).then((updated) => {
      setToast({ type: "success", message: `Return request marked as ${newStatus}` });
      setReturns(returns.map((r) => (r._id === id || r.returnNumber === id ? updated : r)));
      setSelectedReturn(null);
    });
  };

  const columns = [
    {
      header: "Return #",
      accessor: "returnNumber",
      cell: (row) => (
        <div>
          <p className="font-mono font-bold text-amber-300 text-xs">{row.returnNumber}</p>
          <p className="text-[10px] text-slate-400">Order: {row.orderNumber}</p>
        </div>
      ),
    },
    {
      header: "Customer",
      accessor: "customerName",
      cell: (row) => (
        <div>
          <p className="font-bold text-slate-100 text-xs">{row.customerName}</p>
          <p className="text-[10px] text-slate-400">{row.customerEmail}</p>
        </div>
      ),
    },
    {
      header: "Product & Reason",
      accessor: "productName",
      cell: (row) => (
        <div>
          <p className="font-semibold text-slate-200 text-xs">{row.productName}</p>
          <Badge variant="warning" className="text-[10px] mt-0.5">{row.reason}</Badge>
        </div>
      ),
    },
    {
      header: "Refund Amount",
      accessor: "refundAmount",
      cell: (row) => <span className="font-extrabold font-mono text-xs text-rose-300">₹{row.refundAmount?.toLocaleString()}</span>,
    },
    {
      header: "Status",
      accessor: "status",
      cell: (row) => (
        <Badge variant={row.status === "Approved" ? "success" : row.status === "Rejected" ? "danger" : "warning"}>
          {row.status}
        </Badge>
      ),
    },
    {
      header: "Actions",
      sortable: false,
      cell: (row) => (
        <Button variant="secondary" size="sm" onClick={() => setSelectedReturn(row)}>
          Review Request
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Returns & Replacement Portal</h2>
          <p className="text-xs text-slate-400">Approve size swaps, defective returns & process customer store credits</p>
        </div>
      </div>

      <DataTable columns={columns} data={returns} searchKey="customerName" searchPlaceholder="Search customer or order number..." />

      <Modal isOpen={!!selectedReturn} onClose={() => setSelectedReturn(null)} title={`Review Return — ${selectedReturn?.returnNumber}`}>
        {selectedReturn && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <p className="font-bold text-slate-200">{selectedReturn.productName}</p>
              <p className="text-slate-400">Reason: <span className="text-amber-400 font-semibold">{selectedReturn.reason}</span></p>
              <p className="text-slate-400">Action Requested: <span className="text-emerald-400 font-semibold">{selectedReturn.actionRequested}</span></p>
              <p className="text-slate-400">Refund Value: <span className="text-slate-100 font-bold font-mono">₹{selectedReturn.refundAmount?.toLocaleString()}</span></p>
            </div>

            {selectedReturn.images?.length > 0 && (
              <div>
                <p className="text-xs font-bold text-slate-300 mb-2">Customer Uploaded Verification Photos:</p>
                <div className="flex gap-3">
                  {selectedReturn.images.map((img, idx) => (
                    <img key={idx} src={img} alt="Proof" className="w-24 h-24 rounded-xl object-cover ring-1 ring-slate-700" />
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <Button variant="danger" size="sm" onClick={() => handleUpdateStatus(selectedReturn._id, "Rejected")}>
                <XCircle className="w-4 h-4" /> Reject Request
              </Button>
              <Button variant="primary" size="sm" onClick={() => handleUpdateStatus(selectedReturn._id, "Approved")}>
                <CheckCircle className="w-4 h-4" /> Approve Return & Issue Refund
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
