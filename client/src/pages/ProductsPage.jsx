import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Copy,
  Eye,
  Star,
  Check,
  RefreshCw,
  Layers,
  Tag as TagIcon,
  Video,
  Image as ImageIcon
} from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Input, Select, Textarea } from "../components/ui/Input";
import { Toast } from "../components/ui/Toast";
import { apiRequest } from "../services/api";

const SIZE_OPTIONS = [
  { label: "Select Size", value: "" },
  { label: "XS", value: "XS" },
  { label: "S", value: "S" },
  { label: "M", value: "M" },
  { label: "L", value: "L" },
  { label: "XL", value: "XL" },
  { label: "XXL", value: "XXL" },
  { label: "One Size", value: "One Size" },
  { label: "Free Size", value: "Free Size" },
];

const createInventoryItem = (size = "One Size", stock = 5) => ({ size, stock });

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Failed to read the selected file."));
    reader.readAsDataURL(file);
  });

export function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [toast, setToast] = useState(null);
  const [uploadingMedia, setUploadingMedia] = useState(false);

  // Form State with complete Variant & Inventory Sub-Schema support
  const initialForm = {
    productName: "",
    slug: "",
    category: "saree",
    subCategory: "",
    subtitle: "",
    description: "",
    collectionId: "",
    brand: "SAVI Heritage",
    countryOfOrigin: "India",
    price: 18999,
    mrp: 24999,
    tags: "saree, bridal, banarasi",
    metaTitle: "",
    metaDescription: "",
    isFeatured: true,
    isActive: true,
    variants: [
      {
        color: "Crimson Red",
        images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"],
        videos: [],
        price: 18999,
        mrp: 24999,
        costPrice: 9500,
        gstPercent: 5,
        inventory: [
          { size: "One Size", stock: 10 }
        ],
        isDefault: true,
        isActive: true,
      },
    ],
  };

  const [formData, setFormData] = useState(initialForm);

  const fetchProducts = () => {
    setLoading(true);
    apiRequest("/products")
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const fetchCollections = () => {
    apiRequest("/collections")
      .then((data) => {
        const opts = (data || [])
          .filter((c) => c.isActive !== false)
          .map((c) => ({
            label: c.name || c.title || "Untitled Collection",
            value: c._id || c.id || c.slug || "",
          }));
        setCollections([{ label: "Select Collection", value: "" }, ...opts]);
      })
      .catch(() => {
        setCollections([
          { label: "Select Collection", value: "" },
          { label: "Heritage Banarasi Collection", value: "col_1" },
          { label: "Bridal Couture & Lehengas", value: "col_2" },
          { label: "Royal Kanjivaram Silks", value: "col_3" },
        ]);
      });
  };

  useEffect(() => {
    fetchProducts();
    fetchCollections();
  }, []);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData(initialForm);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (prod) => {
    setEditingProduct(prod);
    setFormData({
      ...initialForm,
      ...prod,
      collectionId: prod.collectionId?._id || prod.collectionId || "",
      tags: Array.isArray(prod.tags) ? prod.tags.join(", ") : (prod.tags || ""),
      metaTitle: prod.seo?.metaTitle || prod.metaTitle || "",
      metaDescription: prod.seo?.metaDescription || prod.metaDescription || "",
      variants: prod.variants?.length
        ? prod.variants.map((v, idx) => ({
            color: v.color?.name || v.color || "Standard",
            images: v.images || [],
            videos: v.videos || [],
            price: v.price || prod.price || 0,
            mrp: v.mrp || prod.mrp || 0,
            costPrice: v.costPrice || 0,
            gstPercent: v.gstPercent || 5,
            inventory: v.inventory?.length ? v.inventory : [{ size: v.size || "One Size", stock: v.stock || 0 }],
            isDefault: v.isDefault ?? idx === 0,
            isActive: v.isActive ?? true,
          }))
        : initialForm.variants,
    });
    setIsModalOpen(true);
  };

  const handleDuplicate = (prod) => {
    const duplicated = {
      ...prod,
      _id: undefined,
      productName: `${prod.productName} (Copy)`,
      slug: `${prod.slug}-copy-${Date.now()}`,
    };
    apiRequest("/products", "POST", duplicated).then(() => {
      setToast({ type: "success", message: "Product duplicated successfully!" });
      fetchProducts();
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      apiRequest(`/products/${id}`, "DELETE").then(() => {
        setToast({ type: "success", message: "Product deleted." });
        fetchProducts();
      });
    }
  };

  const handleMediaUpload = async (files, vIdx, type) => {
    if (!files?.length) return;

    setUploadingMedia(true);
    const token = localStorage.getItem("savi_admin_token");
    const uploadedUrls = [];

    try {
      for (const file of Array.from(files)) {
        const base64 = await readFileAsDataUrl(file);
        const response = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            fileData: base64,
            fileName: file.name,
            mimeType: file.type,
            folder: "savi-products",
          }),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.message || `Unable to upload ${file.name}`);
        }

        uploadedUrls.push(data.url);
      }

      const updated = [...formData.variants];
      const targetKey = type === "video" ? "videos" : "images";
      updated[vIdx][targetKey] = [
        ...(updated[vIdx][targetKey] || []),
        ...uploadedUrls,
      ];
      setFormData({ ...formData, variants: updated });
      setToast({
        type: "success",
        message: `${uploadedUrls.length} ${type === "video" ? "video" : "image"}${uploadedUrls.length > 1 ? "s" : ""} uploaded successfully.`,
      });
    } catch (error) {
      setToast({ type: "error", message: error.message || "Media upload failed." });
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.collectionId) {
      setToast({ type: "error", message: "Please select a collection before saving the product." });
      return;
    }

    const endpoint = editingProduct ? `/products/${editingProduct._id || editingProduct.slug}` : "/products";
    const method = editingProduct ? "PUT" : "POST";

    // Ensure at least one variant is marked as default
    let updatedVariants = [...formData.variants];
    const hasDefault = updatedVariants.some((v) => v.isDefault);
    if (!hasDefault && updatedVariants.length > 0) {
      updatedVariants[0].isDefault = true;
    }

    // Find default variant for display pricing
    const defaultVariant = updatedVariants.find((v) => v.isDefault) || updatedVariants[0];

    // Calculate total stock from all variant inventories
    const totalStock = updatedVariants.reduce((sum, v) => {
      const vStock = v.inventory?.reduce((invSum, i) => invSum + Number(i.stock || 0), 0) || 0;
      return sum + vStock;
    }, 0);

    const payload = {
      ...formData,
      collectionId: formData.collectionId,
      slug: formData.slug || formData.productName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      price: defaultVariant ? defaultVariant.price : formData.price,
      mrp: defaultVariant ? defaultVariant.mrp : formData.mrp,
      tags: typeof formData.tags === "string" ? formData.tags.split(",").map((t) => t.trim()).filter(Boolean) : formData.tags,
      variants: updatedVariants,
      totalStock,
      images: defaultVariant?.images?.length ? defaultVariant.images : ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"],
      seo: {
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
      },
    };

    apiRequest(endpoint, method, payload).then(() => {
      setToast({
        type: "success",
        message: editingProduct ? "Product updated successfully!" : "New product published!",
      });
      setIsModalOpen(false);
      fetchProducts();
    });
  };

  /* ---------------------------------------------------------
     Variant Helpers
  --------------------------------------------------------- */
  const handleAddVariant = () => {
    const isFirst = formData.variants.length === 0;
    setFormData({
      ...formData,
      variants: [
        ...formData.variants,
        {
          color: "Emerald Green",
          images: ["https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800"],
          videos: [],
          price: formData.price || 18999,
          mrp: formData.mrp || 24999,
          costPrice: 9000,
          gstPercent: 5,
          inventory: [createInventoryItem("One Size", 5)],
          isDefault: isFirst,
          isActive: true,
        },
      ],
    });
  };

  const handleRemoveVariant = (vIdx) => {
    if (formData.variants.length === 1) {
      alert("At least one variant is required.");
      return;
    }
    const updated = formData.variants.filter((_, idx) => idx !== vIdx);
    // If we removed the default variant, set the first remaining as default
    if (!updated.some((v) => v.isDefault)) {
      updated[0].isDefault = true;
    }
    setFormData({ ...formData, variants: updated });
  };

  const handleSetDisplayVariant = (vIdx) => {
    const updated = formData.variants.map((v, idx) => ({
      ...v,
      isDefault: idx === vIdx,
    }));
    const defaultVar = updated[vIdx];
    setFormData({
      ...formData,
      variants: updated,
      price: defaultVar.price || formData.price,
      mrp: defaultVar.mrp || formData.mrp,
    });
    setToast({ type: "info", message: `Variant #${vIdx + 1} (${defaultVar.color}) marked as Display Variant.` });
  };

  const handleAddInventorySize = (vIdx) => {
    const updated = [...formData.variants];
    updated[vIdx].inventory.push(createInventoryItem("One Size", 5));
    setFormData({ ...formData, variants: updated });
  };

  const handleRemoveInventorySize = (vIdx, iIdx) => {
    const updated = [...formData.variants];
    if (updated[vIdx].inventory.length === 1) {
      alert("Each variant must have at least one size item.");
      return;
    }
    updated[vIdx].inventory = updated[vIdx].inventory.filter((_, idx) => idx !== iIdx);
    setFormData({ ...formData, variants: updated });
  };

  // CSV Export Helper
  const handleExportCsv = (rows) => {
    const headers = "Product Name,Category,Price (INR),Total Stock,Status\n";
    const csvContent =
      "data:text/csv;charset=utf-8," +
      headers +
      rows
        .map((r) => `"${r.productName}","${r.category}",${r.price},${r.totalStock || 0},"${r.isActive ? "Active" : "Inactive"}"`)
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `SAVI_Products_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns = [
    {
      header: "Product & Details",
      accessor: "productName",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.images?.[0] || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=150"}
            alt={row.productName}
            className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-700"
          />
          <div>
            <p className="font-bold text-slate-100 text-xs hover:text-amber-400 transition-colors">{row.productName}</p>
            <p className="text-[10px] text-slate-400 font-mono">/{row.slug}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Category",
      accessor: "category",
      cell: (row) => (
        <div>
          <Badge variant="gold" className="text-[10px] uppercase">
            {row.category}
          </Badge>
          {row.subCategory && <p className="text-[10px] text-slate-400 mt-0.5">{row.subCategory}</p>}
        </div>
      ),
    },
    {
      header: "Display Price",
      accessor: "price",
      cell: (row) => (
        <div>
          <p className="font-bold text-amber-300 font-mono text-xs">₹{row.price?.toLocaleString()}</p>
          {row.mrp > row.price && (
            <p className="text-[10px] text-slate-500 line-through">₹{row.mrp?.toLocaleString()}</p>
          )}
        </div>
      ),
    },
    {
      header: "Variants & Display",
      accessor: "totalStock",
      cell: (row) => {
        const displayVariant = row.variants?.find((v) => v.isDefault) || row.variants?.[0];
        return (
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xs font-mono">{row.totalStock || 0} in stock</span>
              <Badge variant="purple" className="text-[9px]">
                {row.variants?.length || 1} Variant(s)
              </Badge>
            </div>
            {displayVariant && (
              <p className="text-[10px] text-amber-400 font-semibold mt-0.5">
                ★ Display: {displayVariant.color?.name || displayVariant.color || "Default"}
              </p>
            )}
          </div>
        );
      },
    },
    {
      header: "Status",
      accessor: "isActive",
      cell: (row) => (
        <Badge variant={row.isActive ? "success" : "default"}>
          {row.isActive ? "Active" : "Draft"}
        </Badge>
      ),
    },
    {
      header: "Actions",
      sortable: false,
      cell: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => handleOpenEdit(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800"
            title="Edit Product"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDuplicate(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-sky-400 hover:bg-slate-800"
            title="Duplicate Product"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(row._id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800"
            title="Delete Product"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Products Catalog Management</h2>
          <p className="text-xs text-slate-400">Manage products, variants, size stock inventories & display variant selection</p>
        </div>
        <Button variant="primary" onClick={handleOpenAdd}>
          <Plus className="w-4 h-4" /> Create Product
        </Button>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={products}
        searchKey="productName"
        searchPlaceholder="Search saree, lehenga, SKU or variant color..."
        filterOptions={[
          { label: "Saree", value: "saree" },
          { label: "Lehenga", value: "lehanga" },
          { label: "Suit", value: "suit" },
          { label: "Kurti", value: "kurti" },
          { label: "Gown", value: "gown" },
        ]}
        onExportCsv={handleExportCsv}
        bulkActions={(selectedIds, clear) => (
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              if (window.confirm(`Delete ${selectedIds.length} selected items?`)) {
                apiRequest("/products/bulk-delete", "POST", { ids: selectedIds }).then(() => {
                  setToast({ type: "success", message: "Bulk delete completed." });
                  clear();
                  fetchProducts();
                });
              }
            }}
          >
            Delete Selected ({selectedIds.length})
          </Button>
        )}
      />

      {/* Product Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? "Edit Product" : "Create Product"}
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleSave} className="space-y-8">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Basic Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Product Name"
                value={formData.productName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    productName: e.target.value,
                  })
                }
                required
              />

              <Input
                label="Slug"
                value={formData.slug}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    slug: e.target.value,
                  })
                }
                required
              />

              <Select
                label="Category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value,
                  })
                }
                options={[
                  "saree",
                  "suit",
                  "kurti",
                  "gown",
                  "dupatta",
                  "blouse",
                  "cordset",
                  "lehanga",
                ]}
              />

              <Input
                label="Sub Category"
                value={formData.subCategory}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    subCategory: e.target.value,
                  })
                }
              />
            </div>

            <Input
              label="Subtitle"
              value={formData.subtitle}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  subtitle: e.target.value,
                })
              }
            />

            <Textarea
              label="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
            />
          </div>

          {/* Collection */}
          <div className="space-y-4 border-t border-slate-800 pt-6">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Collection
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Collection"
                value={formData.collectionId}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    collectionId: e.target.value,
                  })
                }
                options={collections}
              />

              <Input
                label="Brand"
                value={formData.brand}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    brand: e.target.value,
                  })
                }
              />

              <Input
                label="Country of Origin"
                value={formData.countryOfOrigin}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    countryOfOrigin: e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Cached Pricing */}
          <div className="space-y-4 border-t border-slate-800 pt-6">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Display Pricing
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Price"
                type="number"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: Number(e.target.value),
                  })
                }
              />

              <Input
                label="MRP"
                type="number"
                value={formData.mrp}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    mrp: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>

          {/* Variants & Size Inventory Management */}
          <div className="space-y-6 border-t border-slate-800 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
                  Product Variants & Size Inventory
                </h3>
                <p className="text-xs text-slate-400">
                  Each variant has its own color, price, media & size inventory. Select one single variant as the <strong className="text-amber-300">Display Variant</strong>.
                </p>
              </div>
              <Button variant="secondary" size="sm" type="button" onClick={handleAddVariant}>
                <Plus className="w-3.5 h-3.5" /> Add New Variant
              </Button>
            </div>

            {formData.variants.map((variant, vIdx) => {
              const isDisplay = variant.isDefault;
              return (
                <div
                  key={vIdx}
                  className={`p-5 rounded-2xl border transition-all space-y-5 ${
                    isDisplay
                      ? "bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/30"
                      : "bg-slate-900/80 border-slate-800"
                  }`}
                >
                  {/* Variant Top Header & Display Variant Selector */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-slate-800 text-amber-400 font-bold text-xs flex items-center justify-center border border-slate-700">
                        #{vIdx + 1}
                      </span>
                      <div>
                        <h4 className="font-bold text-sm text-slate-100">
                          {variant.color || `Variant ${vIdx + 1}`}
                        </h4>
                        <p className="text-[10px] text-slate-400">
                          {variant.inventory?.length || 0} Size Stock Item(s)
                        </p>
                      </div>
                      {isDisplay && (
                        <Badge variant="gold" className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-amber-400" /> Default Display Variant
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {!isDisplay ? (
                        <Button
                          variant="outline"
                          size="sm"
                          type="button"
                          onClick={() => handleSetDisplayVariant(vIdx)}
                        >
                          <Star className="w-3.5 h-3.5 text-amber-400" /> Set as Display Variant
                        </Button>
                      ) : (
                        <span className="text-xs font-bold text-amber-400 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/20 border border-amber-500/40">
                          <Check className="w-3.5 h-3.5" /> Display Selected
                        </span>
                      )}

                      {formData.variants.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveVariant(vIdx)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                          title="Remove Variant"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Variant Color, Pricing & Tax */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                    <Input
                      label="Color"
                      value={variant.color}
                      onChange={(e) => {
                        const updated = [...formData.variants];
                        updated[vIdx].color = e.target.value;
                        setFormData({ ...formData, variants: updated });
                      }}
                      placeholder="e.g. Red, Black, Blue Floral"
                    />

                    <Input
                      label="Price (₹)"
                      type="number"
                      value={variant.price}
                      onChange={(e) => {
                        const updated = [...formData.variants];
                        const newPrice = Number(e.target.value);
                        updated[vIdx].price = newPrice;
                        setFormData({
                          ...formData,
                          variants: updated,
                          price: updated[vIdx].isDefault ? newPrice : formData.price,
                        });
                      }}
                      required
                    />

                    <Input
                      label="MRP (₹)"
                      type="number"
                      value={variant.mrp}
                      onChange={(e) => {
                        const updated = [...formData.variants];
                        const newMrp = Number(e.target.value);
                        updated[vIdx].mrp = newMrp;
                        setFormData({
                          ...formData,
                          variants: updated,
                          mrp: updated[vIdx].isDefault ? newMrp : formData.mrp,
                        });
                      }}
                    />

                    <Input
                      label="Cost Price (₹)"
                      type="number"
                      value={variant.costPrice}
                      onChange={(e) => {
                        const updated = [...formData.variants];
                        updated[vIdx].costPrice = Number(e.target.value);
                        setFormData({ ...formData, variants: updated });
                      }}
                    />

                    <Input
                      label="GST %"
                      type="number"
                      value={variant.gstPercent}
                      onChange={(e) => {
                        const updated = [...formData.variants];
                        updated[vIdx].gstPercent = Number(e.target.value);
                        setFormData({ ...formData, variants: updated });
                      }}
                    />
                  </div>

                  {/* Variant Media (Images & Videos) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/40 p-3 rounded-xl border border-slate-800">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Variant Images
                      </label>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => handleMediaUpload(e.target.files, vIdx, "image")}
                        disabled={uploadingMedia}
                        className="mt-1 block w-full text-sm text-slate-300 file:mr-3 file:rounded-xl file:border-0 file:bg-amber-500/20 file:px-3 file:py-2 file:text-amber-300 hover:file:bg-amber-500/30"
                      />
                      {uploadingMedia && <p className="text-[10px] text-amber-400 mt-2">Uploading media...</p>}
                      {variant.images?.length > 0 && (
                        <div className="flex gap-2 mt-2 overflow-x-auto">
                          {variant.images.map((img, i) => (
                            <img key={i} src={img} alt="Preview" className="w-12 h-12 rounded-lg object-cover ring-1 ring-slate-700" />
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Variant Videos
                      </label>
                      <input
                        type="file"
                        multiple
                        accept="video/*"
                        onChange={(e) => handleMediaUpload(e.target.files, vIdx, "video")}
                        disabled={uploadingMedia}
                        className="mt-1 block w-full text-sm text-slate-300 file:mr-3 file:rounded-xl file:border-0 file:bg-amber-500/20 file:px-3 file:py-2 file:text-amber-300 hover:file:bg-amber-500/30"
                      />
                      {variant.videos?.length > 0 && (
                        <div className="flex gap-2 mt-2 overflow-x-auto">
                          {variant.videos.map((videoUrl, i) => (
                            <video key={i} src={videoUrl} controls className="w-24 h-16 rounded-lg object-cover ring-1 ring-slate-700" />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sub-schema: Size & Stock Inventory */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-amber-400" /> Size & Stock Inventory
                      </span>
                      <Button
                        variant="secondary"
                        size="sm"
                        type="button"
                        onClick={() => handleAddInventorySize(vIdx)}
                      >
                        <Plus className="w-3 h-3" /> Add Size Option
                      </Button>
                    </div>

                    <div className="space-y-2">
                      {variant.inventory?.map((invItem, iIdx) => (
                        <div key={iIdx} className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                          <div className="flex-1">
                            <Select
                              label="Size Name"
                              value={invItem.size}
                              onChange={(e) => {
                                const updated = [...formData.variants];
                                updated[vIdx].inventory[iIdx].size = e.target.value;
                                setFormData({ ...formData, variants: updated });
                              }}
                              options={[
                                ...SIZE_OPTIONS,
                                ...(invItem.size && !SIZE_OPTIONS.some((option) => option.value === invItem.size)
                                  ? [{ label: invItem.size, value: invItem.size }]
                                  : []),
                              ]}
                            />
                          </div>

                          <div className="flex-1">
                            <Input
                              label="Stock Quantity"
                              type="number"
                              value={invItem.stock}
                              onChange={(e) => {
                                const updated = [...formData.variants];
                                updated[vIdx].inventory[iIdx].stock = Number(e.target.value);
                                setFormData({ ...formData, variants: updated });
                              }}
                            />
                          </div>

                          <div className="pt-5">
                            <button
                              type="button"
                              onClick={() => handleRemoveInventorySize(vIdx, iIdx)}
                              className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                              title="Delete Size"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Toggle for Variant */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                      <input
                        type="checkbox"
                        checked={variant.isActive}
                        onChange={(e) => {
                          const updated = [...formData.variants];
                          updated[vIdx].isActive = e.target.checked;
                          setFormData({ ...formData, variants: updated });
                        }}
                        className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-500"
                      />
                      Variant Active
                    </label>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tags & SEO */}
          <div className="space-y-4 border-t border-slate-800 pt-6">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              SEO
            </h3>

            <Input
              label="Tags (comma separated)"
              value={formData.tags}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  tags: e.target.value,
                })
              }
            />

            <Input
              label="Meta Title"
              value={formData.metaTitle}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  metaTitle: e.target.value,
                })
              }
            />

            <Textarea
              label="Meta Description"
              value={formData.metaDescription}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  metaDescription: e.target.value,
                })
              }
            />
          </div>

          {/* Settings */}
          <div className="space-y-4 border-t border-slate-800 pt-6">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Settings
            </h3>

            <div className="flex gap-8">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isFeatured: e.target.checked,
                    })
                  }
                  className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-500"
                />
                Featured
              </label>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isActive: e.target.checked,
                    })
                  }
                  className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-500"
                />
                Active
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-800 pt-6">
            <Button
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>

            <Button
              variant="primary"
              type="submit"
            >
              {editingProduct ? "Update Product" : "Create Product"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
