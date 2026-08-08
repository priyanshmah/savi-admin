import React, { useState, useEffect } from "react";
import { Plus, FolderTree, Edit2, Trash2, Eye, Sparkles } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Input, Textarea } from "../components/ui/Input";
import { Toast } from "../components/ui/Toast";
import { apiRequest } from "../services/api";

export function CollectionsPage() {
  const [collections, setCollections] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  
  useEffect(() => {
    apiRequest("/collections").then((res) => setCollections(res)).catch(() => {});
  }, []);

  const [form, setForm] = useState({
    title: "",
    subTitle: "",
    description: "",
    bannerImage: "",
    thumbnail: "",
    isFeatured: false,
    isVisible: true,
    isActive: true,
  });

  const [uploading, setUploading] = useState({
    bannerImage: false,
    thumbnail: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Helper for Cloudinary file uploads
  const handleFileUpload = async (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading((prev) => ({ ...prev, [field]: true }));

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      if (data.secure_url) {
        setForm((prev) => ({ ...prev, [field]: data.secure_url }));
      } else {
        console.error("Cloudinary upload error:", data);
      }
    } catch (error) {
      console.error("Failed to upload image:", error);
    } finally {
      setUploading((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send `form` state to your backend API endpoint
      const response = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        if (onSaveSuccess) onSaveSuccess();
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error("Failed to save collection:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Collections & Categories Management</h2>
          <p className="text-xs text-slate-400">Organize sarees, lehengas & footwear into curated aesthetic collections</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" /> Create Collection
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((col, idx) => (
          <Card key={col._id || idx} className="p-0 overflow-hidden group">
            <div className="relative h-44 overflow-hidden">
              <img
                src={col.bannerImage || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute top-3 right-3 flex gap-2">
                {col.isFeatured && <Badge variant="gold">Featured</Badge>}
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <h3 className="font-bold font-serif text-lg text-white">{col.title}</h3>
                <p className="text-[11px] text-amber-300 font-medium">{col.productsCount || 24} Products Listed</p>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-xs text-slate-400 line-clamp-2">{col.description}</p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-xs">
                <span className="text-[10px] font-mono text-slate-500">/{col.slug}</span>
                <div className="flex items-center gap-2">
                  <button className="text-slate-400 hover:text-amber-400">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="text-slate-400 hover:text-rose-400">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

       <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Collection">
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[80vh] overflow-y-auto px-1">
        {/* Title */}
        <Input
          label="Collection Title *"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          placeholder="e.g. Royal Kanjivaram Silks"
        />

        {/* Subtitle */}
        <Input
          label="Subtitle"
          value={form.subTitle}
          onChange={(e) => setForm({ ...form, subTitle: e.target.value })}
          placeholder="e.g. Handcrafted Heritage Weaves"
        />

        {/* Description */}
        <Textarea
          label="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Brief overview of heritage technique..."
          rows={3}
        />

        {/* Thumbnail Image Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">Thumbnail Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFileUpload(e, "thumbnail")}
            disabled={uploading.thumbnail}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-slate-100 hover:file:bg-slate-200 cursor-pointer"
          />
          {uploading.thumbnail && <p className="text-xs text-blue-500">Uploading thumbnail...</p>}
          {form.thumbnail && (
            <div className="relative w-20 h-20 mt-2 border rounded overflow-hidden">
              <img src={form.thumbnail} alt="Thumbnail preview" className="object-cover w-full h-full" />
            </div>
          )}
        </div>

        {/* Banner Image Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">Banner Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFileUpload(e, "bannerImage")}
            disabled={uploading.bannerImage}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-slate-100 hover:file:bg-slate-200 cursor-pointer"
          />
          {uploading.bannerImage && <p className="text-xs text-blue-500">Uploading banner...</p>}
          {form.bannerImage && (
            <div className="relative w-full h-28 mt-2 border rounded overflow-hidden">
              <img src={form.bannerImage} alt="Banner preview" className="object-cover w-full h-full" />
            </div>
          )}
        </div>

        {/* Toggles / Boolean Fields */}
        <div className="grid grid-cols-3 gap-4 pt-2 border-t">
          <label className="flex items-center space-x-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
              className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4"
            />
            <span>Is Featured</span>
          </label>

          <label className="flex items-center space-x-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.isVisible}
              onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
              className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4"
            />
            <span>Is Visible</span>
          </label>

          <label className="flex items-center space-x-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4"
            />
            <span>Is Active</span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setIsModalOpen(false)}
            disabled={isSubmitting || uploading.bannerImage || uploading.thumbnail}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting || uploading.bannerImage || uploading.thumbnail}
          >
            {isSubmitting ? "Saving..." : "Save Collection"}
          </Button>
        </div>
      </form>
    </Modal>
    </div>
  );
}
