import React, { useState, useEffect } from "react";
import { Plus, BookOpen, Eye, ThumbsUp, MessageSquare, Calendar, Edit2 } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Input, Textarea } from "../components/ui/Input";
import { Toast } from "../components/ui/Toast";
import { apiRequest } from "../services/api";

export function JournalsPage() {
  const [journals, setJournals] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "Craftsmanship",
    bannerImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
    readingTime: "5 min read",
    status: "Published",
  });

  useEffect(() => {
    apiRequest("/journals").then((res) => setJournals(res)).catch(() => {});
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      slug: form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      publishedAt: new Date(),
    };
    apiRequest("/journals", "POST", payload).then((newJ) => {
      setJournals([newJ, ...journals]);
      setIsModalOpen(false);
      setToast({ type: "success", message: "Journal article published!" });
    });
  };

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Editorial Journals & Fashion CMS</h2>
          <p className="text-xs text-slate-400">Publish handloom stories, bridal style guides & cultural blogs</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" /> Write Journal Article
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {journals.map((j, idx) => (
          <Card key={j._id || idx} className="p-0 overflow-hidden flex flex-col sm:flex-row">
            <img
              src={j.bannerImage || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"}
              alt={j.title}
              className="w-full sm:w-48 h-48 sm:h-auto object-cover"
            />
            <div className="p-5 flex-1 space-y-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="purple">{j.category}</Badge>
                  <span className="text-[10px] text-slate-400 font-mono">{j.readingTime}</span>
                </div>
                <h3 className="font-bold text-slate-100 text-sm font-serif">{j.title}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{j.excerpt}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-sky-400" /> {j.viewsCount || 1200}</span>
                  <span className="flex items-center gap-1"><ThumbsUp className="w-3.5 h-3.5 text-amber-400" /> {j.likesCount || 180}</span>
                </div>
                <Badge variant="success">{j.status}</Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Write Editorial Article" maxWidth="max-w-2xl">
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Article Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            placeholder="e.g. The Secrets of Real Kadwa Zari Embroidery"
          />
          <Input
            label="Short Summary / Excerpt"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          />
          <Textarea
            label="Main Story Content"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
          />
          <Input
            label="Cover Image URL"
            value={form.bannerImage}
            onChange={(e) => setForm({ ...form, bannerImage: e.target.value })}
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Publish Story
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
