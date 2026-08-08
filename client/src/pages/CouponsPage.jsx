import React, { useState, useEffect } from "react";
import { Plus, Tag, Check, Calendar, Percent } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Input, Select } from "../components/ui/Input";
import { Toast } from "../components/ui/Toast";
import { apiRequest } from "../services/api";

export function CouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({
    code: "",
    type: "Percentage",
    value: 20,
    minOrderValue: 5000,
    maxDiscount: 2500,
    expiryDate: "2026-12-31",
  });

  useEffect(() => {
    apiRequest("/coupons").then((res) => setCoupons(res)).catch(() => {});
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      code: form.code.toUpperCase(),
      expiryDate: new Date(form.expiryDate),
      isActive: true,
      timesUsed: 0,
    };
    apiRequest("/coupons", "POST", payload).then((newC) => {
      setCoupons([newC, ...coupons]);
      setIsModalOpen(false);
      setToast({ type: "success", message: `Coupon ${newC.code} generated!` });
    });
  };

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Coupons & Festive Discounts</h2>
          <p className="text-xs text-slate-400">Configure promotional discount codes, minimum basket size & usage limits</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" /> Create Promo Code
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {coupons.map((c, idx) => (
          <Card key={c._id || idx} className="p-5 border-amber-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-lg text-amber-300 tracking-wider px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30">
                {c.code}
              </span>
              <Badge variant={c.isActive ? "success" : "default"}>{c.isActive ? "Active" : "Expired"}</Badge>
            </div>

            <div className="text-xs text-slate-300 space-y-1">
              <p>
                Discount:{" "}
                <span className="font-bold text-slate-100">
                  {c.type === "Percentage" ? `${c.value}% Off` : c.type === "Flat" ? `₹${c.value} Flat Off` : "Free Delivery"}
                </span>
              </p>
              <p>Min Order Value: <span className="font-mono font-semibold text-slate-200">₹{c.minOrderValue}</span></p>
              <p>Times Used: <span className="font-mono text-emerald-400 font-bold">{c.timesUsed || 0} times</span></p>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Promotional Coupon">
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Coupon Code"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            required
            placeholder="e.g. SAVIFESTIVE20"
          />
          <Select
            label="Discount Type"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            options={["Percentage", "Flat", "Free Shipping"]}
          />
          <Input
            label="Discount Value"
            type="number"
            value={form.value}
            onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
            required
          />
          <Input
            label="Minimum Order Amount (₹)"
            type="number"
            value={form.minOrderValue}
            onChange={(e) => setForm({ ...form, minOrderValue: Number(e.target.value) })}
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Activate Promo
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
