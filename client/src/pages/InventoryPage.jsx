import React, { useState, useEffect } from "react";
import { Boxes, AlertTriangle, ArrowRightLeft, RefreshCw, Barcode } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { Toast } from "../components/ui/Toast";
import { apiRequest } from "../services/api";

export function InventoryPage() {
  const [products, setProducts] = useState([]);
  const [selectedProd, setSelectedProd] = useState(null);
  const [toast, setToast] = useState(null);
  const [stockAdd, setStockAdd] = useState(10);

  useEffect(() => {
    apiRequest("/products").then((res) => setProducts(res)).catch(() => {});
  }, []);

  const handleAdjustStock = (e) => {
    e.preventDefault();
    if (!selectedProd) return;
    const updatedVariants = selectedProd.variants.map((v) => ({
      ...v,
      stock: v.stock + Number(stockAdd),
    }));
    const totalStock = updatedVariants.reduce((sum, v) => sum + v.stock, 0);

    apiRequest(`/products/${selectedProd._id || selectedProd.slug}`, "PUT", {
      variants: updatedVariants,
      totalStock,
    }).then(() => {
      setToast({ type: "success", message: `Added +${stockAdd} stock units to ${selectedProd.productName}` });
      setProducts(products.map((p) => (p._id === selectedProd._id ? { ...p, totalStock } : p)));
      setSelectedProd(null);
    });
  };

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Warehouse & Inventory Control</h2>
          <p className="text-xs text-slate-400">Stock audit across Surat handloom hub & Worli fulfillment facility</p>
        </div>
      </div>

      {/* Stock Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-4 border-amber-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400">Total Active SKUs</span>
            <Boxes className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-2xl font-extrabold text-amber-300 font-mono mt-2">{products.length * 3 + 12}</p>
          <span className="text-[10px] text-slate-400">Across 3 Warehouses</span>
        </Card>

        <Card className="p-4 border-rose-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400">Low Stock Warnings</span>
            <AlertTriangle className="w-5 h-5 text-rose-400" />
          </div>
          <p className="text-2xl font-extrabold text-rose-400 font-mono mt-2">
            {products.filter((p) => (p.totalStock || 0) < 5).length} Items
          </p>
          <span className="text-[10px] text-rose-400 font-semibold">Immediate reorder required</span>
        </Card>

        <Card className="p-4 border-emerald-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400">Total Inventory Value</span>
            <RefreshCw className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-300 font-mono mt-2">₹42.8 Lakhs</p>
          <span className="text-[10px] text-emerald-400 font-semibold">Healthy stock turnover</span>
        </Card>
      </div>

      {/* Inventory Items List */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
        <h3 className="font-bold text-slate-100 text-sm">Stock Level Inspection</h3>
        <div className="divide-y divide-slate-800/80">
          {products.map((p, idx) => (
            <div key={p._id || idx} className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={p.images?.[0] || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=150"}
                  alt={p.productName}
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div>
                  <p className="font-bold text-xs text-slate-200">{p.productName}</p>
                  <p className="text-[10px] text-slate-400">{p.category} • {p.variants?.length || 1} Variant(s)</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-mono font-bold text-xs text-slate-100">{p.totalStock || 0} Units</p>
                  {(p.totalStock || 0) < 5 ? (
                    <Badge variant="danger" className="text-[9px]">Low Stock</Badge>
                  ) : (
                    <Badge variant="success" className="text-[9px]">Optimal</Badge>
                  )}
                </div>
                <Button variant="secondary" size="sm" onClick={() => setSelectedProd(p)}>
                  Adjust Stock
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      <Modal isOpen={!!selectedProd} onClose={() => setSelectedProd(null)} title="Adjust Stock Quantity">
        {selectedProd && (
          <form onSubmit={handleAdjustStock} className="space-y-4">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <p className="font-bold text-xs text-slate-200">{selectedProd.productName}</p>
              <p className="text-[10px] text-slate-400">Current Total Stock: {selectedProd.totalStock} units</p>
            </div>
            <Input
              label="Add / Restock Quantity"
              type="number"
              value={stockAdd}
              onChange={(e) => setStockAdd(e.target.value)}
              required
            />
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setSelectedProd(null)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Apply Stock Transfer
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
