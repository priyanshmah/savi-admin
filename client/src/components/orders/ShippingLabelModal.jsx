import React from "react";
import { Printer, Truck, Package } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";

export function ShippingLabelModal({ isOpen, onClose, order }) {
  if (!order) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Courier Shipping Label — ${order.orderNumber}`} maxWidth="max-w-md">
      <div className="space-y-4">
        <Button variant="primary" size="sm" className="w-full" onClick={() => window.print()}>
          <Printer className="w-4 h-4" /> Print Dispatch Barcode Label
        </Button>

        <div className="printable-area p-6 bg-white text-slate-900 rounded-2xl border-2 border-dashed border-slate-400 font-mono text-xs space-y-4 shadow-xl">
          {/* Label Header */}
          <div className="flex items-center justify-between pb-3 border-b-2 border-slate-900">
            <div>
              <p className="font-extrabold text-sm tracking-wider">SAVI EXPRESS DISPATCH</p>
              <p className="text-[10px] text-slate-600">Surat Central Fashion Hub</p>
            </div>
            <div className="text-right">
              <span className="bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                PREPAID
              </span>
            </div>
          </div>

          {/* Courier & Tracking */}
          <div className="bg-slate-100 p-3 rounded-lg border border-slate-300 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold">Courier Partner</p>
              <p className="font-bold text-sm text-slate-900">{order.courierPartner || "Delhivery Surface"}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-500 uppercase font-bold">AWB Tracking #</p>
              <p className="font-bold text-sm text-amber-700">{order.trackingNumber || "DEL202699812"}</p>
            </div>
          </div>

          {/* Barcode Simulation */}
          <div className="py-2 text-center bg-slate-950 text-white rounded p-3">
            <div className="font-mono text-2xl tracking-[0.3em] font-black font-serif select-none">
              ||||| | |||| ||| ||||||| | ||
            </div>
            <p className="text-[10px] text-slate-400 mt-1 font-mono">{order.trackingNumber || "DEL202699812"}</p>
          </div>

          {/* Destination Address */}
          <div className="pt-2">
            <p className="text-[10px] font-bold uppercase text-slate-500">Deliver To:</p>
            <p className="font-bold text-sm text-slate-900">{order.customer?.name}</p>
            <p>{order.shippingAddress?.street}</p>
            <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}</p>
            <p className="font-bold mt-1">Phone: {order.customer?.phone}</p>
          </div>

          <div className="pt-2 border-t border-slate-300 flex justify-between text-[10px] text-slate-500">
            <span>Weight: 1.25 kg</span>
            <span>Pieces: {order.items?.length || 1}</span>
            <span>Ref: {order.orderNumber}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}
