import React, { useState, useEffect } from "react";
import { Search, ShoppingBag, ShoppingCart, Users, FolderTree, BookOpen, ArrowRight, Command } from "lucide-react";
import { Modal } from "../ui/Modal";

export function GlobalSearchModal({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open search modal
          onNavigate("__open_search__");
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onNavigate]);

  const quickLinks = [
    { title: "Royal Crimson Banarasi Zari Saree", type: "Product", tab: "products", icon: ShoppingBag },
    { title: "Order #ORD-2026-8891 (Priya Sharma)", type: "Order", tab: "orders", icon: ShoppingCart },
    { title: "Priya Sharma (VIP Customer - ₹2,15,000 LTV)", type: "Customer", tab: "customers", icon: Users },
    { title: "Heritage Banarasi Collection", type: "Collection", tab: "collections", icon: FolderTree },
    { title: "The Art of Kadwa Weaving Editorial", type: "Journal", tab: "journals", icon: BookOpen },
  ];

  const filtered = quickLinks.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Global Instant Search" maxWidth="max-w-xl">
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" />
          <input
            type="text"
            autoFocus
            placeholder="Type a product, order number, customer name or collection..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-900 text-slate-100 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/50 text-sm placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-1 pt-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
            Quick Suggestions
          </p>
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    onNavigate(item.tab);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/80 transition-colors text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-amber-500/20 text-amber-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-200 group-hover:text-amber-300">
                        {item.title}
                      </p>
                      <span className="text-[10px] text-slate-400">{item.type}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-transform group-hover:translate-x-1" />
                </button>
              );
            })
          ) : (
            <p className="text-xs text-slate-400 p-4 text-center">No matching search results.</p>
          )}
        </div>
      </div>
    </Modal>
  );
}
