import React, { useState } from "react";
import { Star, Check, X, ShieldAlert, MessageSquare } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Toast } from "../components/ui/Toast";

export function ReviewsPage() {
  const [toast, setToast] = useState(null);
  const [reviews, setReviews] = useState([
    {
      id: 1,
      user: "Priya Sharma",
      product: "Royal Crimson Banarasi Zari Silk Saree",
      rating: 5,
      comment: "Absolutely breathtaking weave! The gold zari border is pure kadwa handloom perfection. Received so many compliments at my cousin's wedding.",
      date: "Yesterday",
      status: "Approved",
    },
    {
      id: 2,
      user: "Ananya Roy",
      product: "Golden Mustard Kanjivaram Brocade Saree",
      rating: 5,
      comment: "Lustrous mulberry silk with heavy zari border. Fast delivery to Kolkata!",
      date: "3 days ago",
      status: "Approved",
    },
    {
      id: 3,
      user: "Spam Bot",
      product: "Midnight Navy Silk Printed Kurti Set",
      rating: 1,
      comment: "Visit fake-website.com for discounts!",
      date: "5 hours ago",
      status: "Pending Spam Flag",
    },
  ]);

  const handleAction = (id, newStatus) => {
    setReviews(reviews.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
    setToast({ type: "success", message: `Review marked as ${newStatus}` });
  };

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Customer Ratings & Moderation</h2>
          <p className="text-xs text-slate-400">Moderate product reviews, approve buyer photos & flag automated spam</p>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((rev) => (
          <Card key={rev.id} className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <p className="font-bold text-slate-100 text-sm">{rev.user}</p>
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <Badge variant={rev.status === "Approved" ? "success" : "danger"}>{rev.status}</Badge>
              </div>
              <p className="text-xs text-amber-300 font-semibold">{rev.product}</p>
              <p className="text-xs text-slate-300 italic">"{rev.comment}"</p>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => handleAction(rev.id, "Approved")}>
                <Check className="w-4 h-4 text-emerald-400" /> Approve
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleAction(rev.id, "Rejected / Spam")}>
                <X className="w-4 h-4" /> Reject
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
