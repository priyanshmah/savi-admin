import React from "react";
import { CreditCard, IndianRupee, ShieldCheck, Download } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export function PaymentsPage() {
  const transactions = [
    { txnId: "pay_Rzp992817263", method: "Razorpay (UPI)", amount: 18949, order: "ORD-2026-8891", date: "Today", status: "Settled" },
    { txnId: "upi_9921048821", method: "GPay UPI", amount: 23624, order: "ORD-2026-8892", date: "Yesterday", status: "Settled" },
    { txnId: "pay_Rzp100092182", method: "Razorpay Cards", amount: 49018, order: "ORD-2026-8893", date: "Yesterday", status: "Settled" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Payments, Tax & GST Settlement</h2>
          <p className="text-xs text-slate-400">Razorpay gateway logs, settlement cycles & GST tax filing reports</p>
        </div>
        <Button variant="secondary">
          <Download className="w-4 h-4" /> Download GST Return Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-4 border-emerald-500/30">
          <span className="text-xs font-bold uppercase text-slate-400">Total Net Settlements</span>
          <p className="text-2xl font-extrabold text-emerald-300 font-mono mt-2">₹14.85 Lakhs</p>
          <span className="text-[10px] text-emerald-400">Auto-settled to HDFC Current A/c</span>
        </Card>
        <Card className="p-4 border-amber-500/30">
          <span className="text-xs font-bold uppercase text-slate-400">GST Tax Liability (5% & 12%)</span>
          <p className="text-2xl font-extrabold text-amber-300 font-mono mt-2">₹74,250</p>
          <span className="text-[10px] text-amber-400">Ready for GSTR-3B Filing</span>
        </Card>
        <Card className="p-4 border-sky-500/30">
          <span className="text-xs font-bold uppercase text-slate-400">Razorpay Gateway Uptime</span>
          <p className="text-2xl font-extrabold text-sky-300 font-mono mt-2">99.98%</p>
          <span className="text-[10px] text-sky-400">0 Failed Webhooks</span>
        </Card>
      </div>

      <Card>
        <CardHeader title="Payment Gateway Log History" subtitle="Live transactions processed via Razorpay / UPI" />
        <div className="divide-y divide-slate-800">
          {transactions.map((t, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between text-xs">
              <div>
                <p className="font-mono font-bold text-amber-300">{t.txnId}</p>
                <p className="text-slate-400">{t.method} • Order: {t.order}</p>
              </div>
              <div className="text-right">
                <p className="font-extrabold font-mono text-slate-100 text-sm">₹{t.amount.toLocaleString()}</p>
                <Badge variant="success">{t.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
