import React from "react";
import { Printer, Download, Sparkles } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";

export function InvoiceModal({ isOpen, onClose, order }) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Tax Invoice — ${order.orderNumber}`} maxWidth="max-w-3xl">
      <div className="space-y-6">
        <div className="flex justify-end gap-2">
          <Button variant="primary" size="sm" onClick={handlePrint}>
            <Printer className="w-4 h-4" /> Print / Save as PDF
          </Button>
        </div>

        {/* Printable Area */}
        <div className="printable-area p-8 bg-slate-900 rounded-2xl border border-slate-800 text-slate-200 text-xs space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center text-lg">S</span>
                <span className="text-xl font-bold font-serif text-white tracking-wide">SAVI ONLINE</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                SAVI FASHIONS & ETHNIC WEAR PRIVATE LIMITED<br />
                GSTIN: 27AAAAA0000A1Z5 | HSN: 5007 / 6204<br />
                Varanasi Handloom Hub, MIDC Worli, Mumbai 400018
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30">
                TAX INVOICE
              </span>
              <p className="mt-2 font-mono text-sm text-slate-100 font-bold">{order.orderNumber}</p>
              <p className="text-slate-400">Date: {new Date(order.createdAt || Date.now()).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Customer & Shipping Info */}
          <div className="grid grid-cols-2 gap-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <div>
              <p className="font-bold text-amber-400 uppercase tracking-wider text-[10px] mb-1">Billed To</p>
              <p className="font-semibold text-slate-100">{order.customer?.name}</p>
              <p className="text-slate-400">{order.customer?.email}</p>
              <p className="text-slate-400">{order.customer?.phone}</p>
            </div>
            <div>
              <p className="font-bold text-amber-400 uppercase tracking-wider text-[10px] mb-1">Shipping Destination</p>
              <p className="text-slate-300">{order.shippingAddress?.street}</p>
              <p className="text-slate-300">{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}</p>
              <p className="text-slate-400 font-semibold mt-1">Courier: {order.courierPartner || "Delhivery"} ({order.trackingNumber})</p>
            </div>
          </div>

          {/* Line Items Table */}
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400">
                <th className="py-2">Item Description</th>
                <th className="py-2">SKU / Color</th>
                <th className="py-2 text-right">Price</th>
                <th className="py-2 text-center">Qty</th>
                <th className="py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {order.items?.map((item, idx) => (
                <tr key={idx}>
                  <td className="py-3 font-medium text-slate-100">{item.productName}</td>
                  <td className="py-3 text-slate-400 font-mono text-[11px]">{item.sku} ({item.color || "Default"})</td>
                  <td className="py-3 text-right">₹{item.price?.toLocaleString()}</td>
                  <td className="py-3 text-center font-bold">{item.quantity}</td>
                  <td className="py-3 text-right font-bold text-slate-100">₹{(item.price * item.quantity).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Amount Calculation Summary */}
          <div className="flex justify-end pt-4 border-t border-slate-800">
            <div className="w-64 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span>₹{(order.subtotal || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>GST (5% Included):</span>
                <span>₹{(order.gstAmount || 0).toLocaleString()}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount Code ({order.couponCode || "PROMO"}):</span>
                  <span>-₹{order.discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>Shipping Charges:</span>
                <span className="text-emerald-400">FREE</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-700 text-sm font-extrabold text-amber-400">
                <span>Grand Total:</span>
                <span>₹{(order.totalAmount || 0).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="text-center pt-6 border-t border-slate-800 text-[10px] text-slate-500">
            Thank you for shopping at SAVI Online! Handcrafted Indian Fashion delivered with love.
          </div>
        </div>
      </div>
    </Modal>
  );
}
