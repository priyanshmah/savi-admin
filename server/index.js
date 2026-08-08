import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";
import Customer from "./models/Customer.js";
import Collection from "./models/Collection.js";
import Journal from "./models/Journal.js";
import Return from "./models/Return.js";
import Coupon from "./models/Coupon.js";
import ActivityLog from "./models/ActivityLog.js";
import { seedProducts, seedOrders, seedCustomers, seedCollections, seedJournals, seedReturns, seedCoupons } from "./scripts/seed.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

// In-Memory Fallback Store if MongoDB is disconnected
let memProducts = [...seedProducts];
let memOrders = [...seedOrders];
let memCustomers = [...seedCustomers];
let memCollections = [...seedCollections];
let memJournals = [...seedJournals];
let memReturns = [...seedReturns];
let memCoupons = [...seedCoupons];
let memUsers = [
  { _id: "usr_1", name: "Ananya Desai", email: "admin@savi.com", role: "Admin", department: "Executive", phone: "+91 98200 11223", isActive: true },
  { _id: "usr_2", name: "Rahul Verma", email: "rahul@savi.com", role: "Manager", department: "Inventory & Merchandising", phone: "+91 98110 33445", isActive: true },
  { _id: "usr_3", name: "Sneha Kapur", email: "sneha@savi.com", role: "Staff", department: "Order Processing", phone: "+91 98330 55667", isActive: true },
  { _id: "usr_4", name: "Rohan Mehta", email: "rohan@savi.com", role: "Support", department: "Customer Experience", phone: "+91 98770 77889", isActive: true },
];
let memActivityLogs = [
  { _id: "act_1", userName: "Ananya Desai", userRole: "Admin", action: "System Login", details: "Admin authenticated with 2FA.", ipAddress: "192.168.1.4", createdAt: new Date() },
  { _id: "act_2", userName: "Rahul Verma", userRole: "Manager", action: "Stock Update", details: "Updated stock for Royal Crimson Banarasi Saree (+5 units).", ipAddress: "192.168.1.12", createdAt: new Date(Date.now() - 3600000) },
  { _id: "act_3", userName: "Sneha Kapur", userRole: "Staff", action: "Order Shipped", details: "Marked order ORD-2026-8891 as Shipped via Delhivery.", ipAddress: "192.168.1.18", createdAt: new Date(Date.now() - 7200000) },
];

let isDbConnected = false;
connectDB().then(connected => { isDbConnected = connected; });

const JWT_SECRET = process.env.JWT_SECRET || "savi_admin_super_secret_jwt_key_2026";

// Auth Routes
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (email === "admin@savi.com" || email === "manager@savi.com" || email === "staff@savi.com" || email === "support@savi.com") {
    const roleMap = {
      "admin@savi.com": "Admin",
      "manager@savi.com": "Manager",
      "staff@savi.com": "Staff",
      "support@savi.com": "Support",
    };
    const role = roleMap[email] || "Admin";
    const name = email.split("@")[0].toUpperCase();
    const token = jwt.sign({ email, role, name }, JWT_SECRET, { expiresIn: "7d" });
    return res.json({
      token,
      user: { name: `${name} User`, email, role, department: "SAVI Ops", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
    });
  }
  return res.status(401).json({ message: "Invalid email or password. Use demo login: admin@savi.com" });
});

// Products Routes
app.post("/api/upload", async (req, res) => {
  const { fileData, fileName, mimeType, folder = "savi-products" } = req.body || {};

  if (!fileData || !mimeType) {
    return res.status(400).json({ message: "Please provide a file to upload." });
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    return res.status(500).json({ message: "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME and CLOUDINARY_UPLOAD_PRESET." });
  }

  const resourceType = mimeType.startsWith("video/") ? "video" : "image";
  const formBody = new URLSearchParams();
  formBody.append("file", fileData);
  formBody.append("upload_preset", uploadPreset);
  formBody.append("folder", folder);
  formBody.append("resource_type", resourceType);
  formBody.append("public_id", `${Date.now()}-${(fileName || "upload").replace(/\.[^.]+$/, "")}`);

  try {
    const cloudResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formBody,
    });

    const data = await cloudResponse.json().catch(() => ({}));
    if (!cloudResponse.ok || data.error) {
      throw new Error(data.error?.message || "Cloudinary upload failed");
    }

    return res.json({ url: data.secure_url, publicId: data.public_id, resourceType });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Upload failed" });
  }
});

app.get("/api/products", async (req, res) => {
  try {
    if (isDbConnected) {
      const products = await Product.find().sort({ createdAt: -1 });
      return res.json(products);
    }
  } catch (err) {}
  res.json(memProducts);
});

app.post("/api/products", async (req, res) => {
  const productData = req.body;
  try {
    if (isDbConnected) {
      const newProduct = new Product(productData);
      await newProduct.save();
      return res.status(201).json(newProduct);
    }
  } catch (err) {}
  const totalStock = (productData.variants || []).reduce((sum, variant) => {
    if (Array.isArray(variant.inventory)) {
      return sum + variant.inventory.reduce((inventorySum, item) => inventorySum + Number(item.stock || 0), 0);
    }
    return sum + Number(variant.stock || 0);
  }, 0);

  const newProduct = {
    ...productData,
    _id: "prod_" + Date.now(),
    totalStock,
    images: productData.images || productData.variants?.[0]?.images || [],
    createdAt: new Date(),
  };
  memProducts.unshift(newProduct);
  memActivityLogs.unshift({ _id: "act_" + Date.now(), userName: "Admin", userRole: "Admin", action: "Created Product", details: `Added product: ${newProduct.productName}`, ipAddress: "127.0.0.1", createdAt: new Date() });
  res.status(201).json(newProduct);
});

app.put("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  try {
    if (isDbConnected) {
      const updated = await Product.findByIdAndUpdate(id, updateData, { new: true });
      return res.json(updated);
    }
  } catch (err) {}
  const index = memProducts.findIndex(p => p._id === id || p.slug === id);
  if (index !== -1) {
    memProducts[index] = { ...memProducts[index], ...updateData };
    return res.json(memProducts[index]);
  }
  res.status(404).json({ message: "Product not found" });
});

app.delete("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  try {
    if (isDbConnected) {
      await Product.findByIdAndDelete(id);
      return res.json({ message: "Product deleted successfully" });
    }
  } catch (err) {}
  memProducts = memProducts.filter(p => p._id !== id && p.slug !== id);
  res.json({ message: "Product deleted successfully" });
});

// Bulk product actions
app.post("/api/products/bulk-delete", (req, res) => {
  const { ids } = req.body;
  memProducts = memProducts.filter(p => !ids.includes(p._id));
  res.json({ message: `Deleted ${ids.length} products` });
});

// Orders Routes
app.get("/api/orders", async (req, res) => {
  try {
    if (isDbConnected) {
      const orders = await Order.find().sort({ createdAt: -1 });
      return res.json(orders);
    }
  } catch (err) {}
  res.json(memOrders);
});

app.put("/api/orders/:id/status", async (req, res) => {
  const { id } = req.params;
  const { shippingStatus, paymentStatus } = req.body;
  const order = memOrders.find(o => o._id === id || o.orderNumber === id);
  if (order) {
    if (shippingStatus) order.shippingStatus = shippingStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    order.timeline.push({
      status: shippingStatus || paymentStatus,
      title: `Status updated to ${shippingStatus || paymentStatus}`,
      description: `Updated by Admin via SAVI Control Panel.`,
      timestamp: new Date(),
    });
    return res.json(order);
  }
  res.status(404).json({ message: "Order not found" });
});

// Collections Routes
app.get("/api/collections", (req, res) => res.json(memCollections.map((collection) => ({
  ...collection,
  name: collection.name || collection.title,
  isActive: collection.isActive ?? collection.isVisible ?? true,
}))));
app.post("/api/collections", (req, res) => {
  const newCol = {
    ...req.body,
    _id: "col_" + Date.now(),
    name: req.body.name || req.body.title,
    isActive: req.body.isActive ?? req.body.isVisible ?? true,
  };
  memCollections.unshift(newCol);
  res.status(201).json(newCol);
});

// Journals Routes
app.get("/api/journals", (req, res) => res.json(memJournals));
app.post("/api/journals", (req, res) => {
  const newJ = { ...req.body, _id: "jrn_" + Date.now(), createdAt: new Date() };
  memJournals.unshift(newJ);
  res.status(201).json(newJ);
});

// Customers Routes
app.get("/api/customers", (req, res) => res.json(memCustomers));

// Returns Routes
app.get("/api/returns", (req, res) => res.json(memReturns));
app.put("/api/returns/:id", (req, res) => {
  const { id } = req.params;
  const { status, adminNotes } = req.body;
  const ret = memReturns.find(r => r._id === id || r.returnNumber === id);
  if (ret) {
    if (status) ret.status = status;
    if (adminNotes) ret.adminNotes = adminNotes;
    return res.json(ret);
  }
  res.status(404).json({ message: "Return request not found" });
});

// Coupons Routes
app.get("/api/coupons", (req, res) => res.json(memCoupons));
app.post("/api/coupons", (req, res) => {
  const newC = { ...req.body, _id: "cpn_" + Date.now() };
  memCoupons.unshift(newC);
  res.status(201).json(newC);
});

// Analytics & Dashboard Summary
app.get("/api/analytics/dashboard", (req, res) => {
  const totalSales = memOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const pendingOrders = memOrders.filter(o => o.shippingStatus === "Pending" || o.shippingStatus === "Packed").length;
  const deliveredOrders = memOrders.filter(o => o.shippingStatus === "Delivered").length;
  const returnedOrders = memReturns.length;
  const totalProducts = memProducts.length;
  const lowStockCount = memProducts.filter(p => (p.totalStock || 0) < 5).length;

  res.json({
    kpis: {
      todaysSales: 91468,
      monthlyRevenue: 1485000,
      totalOrders: memOrders.length + 142,
      pendingOrders,
      deliveredOrders,
      returnedOrders,
      inventoryStatus: lowStockCount > 0 ? "Alert Required" : "Optimal",
      lowStockAlerts: lowStockCount,
      visitorsToday: 14820,
      conversionRate: 3.42,
    },
    revenueGraph: [
      { name: "Mon", sales: 120000, orders: 14 },
      { name: "Tue", sales: 145000, orders: 19 },
      { name: "Wed", sales: 110000, orders: 12 },
      { name: "Thu", sales: 190000, orders: 24 },
      { name: "Fri", sales: 240000, orders: 31 },
      { name: "Sat", sales: 310000, orders: 42 },
      { name: "Sun", sales: 370000, orders: 48 },
    ],
    categoryShare: [
      { name: "Saree", value: 45 },
      { name: "Lehenga", value: 25 },
      { name: "Anarkali", value: 15 },
      { name: "Kurti Set", value: 10 },
      { name: "Dupatta & Accessories", value: 5 },
    ],
    topCities: [
      { city: "Mumbai", revenue: 420000, orders: 84 },
      { city: "Delhi NCR", revenue: 380000, orders: 76 },
      { city: "Kolkata", revenue: 290000, orders: 58 },
      { city: "Bengaluru", revenue: 260000, orders: 52 },
      { city: "Hyderabad", revenue: 210000, orders: 41 },
    ],
  });
});

// Users & Logs
app.get("/api/users", (req, res) => res.json(memUsers));
app.post("/api/users", (req, res) => {
  const newUser = { ...req.body, _id: "usr_" + Date.now() };
  memUsers.push(newUser);
  res.status(201).json(newUser);
});

app.get("/api/activity-logs", (req, res) => res.json(memActivityLogs));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`SAVI Online Admin Server running on port ${PORT}`);
});
