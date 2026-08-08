import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Customer from "../models/Customer.js";
import Collection from "../models/Collection.js";
import Journal from "../models/Journal.js";
import Return from "../models/Return.js";
import Coupon from "../models/Coupon.js";
import User from "../models/User.js";

dotenv.config();

export const seedProducts = [
  {
    productName: "Royal Crimson Banarasi Zari Silk Saree",
    slug: "royal-crimson-banarasi-zari-silk-saree",
    category: "Saree",
    subCategory: "Banarasi",
    description: "Handcrafted pure Banarasi silk saree featuring exquisite intricate kadwa gold zari floral jaal with handcrafted meenakari highlight motifs.",
    shortDescription: "Pure Banarasi Silk Saree with heavy Zari borders & unstitched blouse piece.",
    price: 18999,
    mrp: 24999,
    costPrice: 9500,
    gstPercent: 5,
    fabricDetails: {
      fabric: "Pure Katan Silk",
      weaveType: "Handloom Kadwa Weave",
      workType: ["Gold Zari", "Meenakari Work", "Woven Border"],
      occasion: ["Wedding", "Bridal", "Festive"],
      region: "Banaras",
      blouseIncluded: true,
      blouseFabric: "Brocade Silk (0.8m)",
      sareeLength: "6.3m (including blouse)",
      washCare: "Dry Clean Only",
    },
    variants: [
      {
        sku: "SAVI-BAN-CRIMSON-01",
        color: { name: "Crimson Red", hex: "#800020" },
        size: "Free Size",
        blousePieceSize: "0.8m unstitched",
        stock: 12,
        isAvailable: true,
        images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"],
      },
      {
        sku: "SAVI-BAN-MAROON-02",
        color: { name: "Deep Maroon", hex: "#4A0404" },
        size: "Free Size",
        blousePieceSize: "0.8m unstitched",
        stock: 8,
        priceOverride: 19499,
        isAvailable: true,
        images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800",
    ],
    brand: "SAVI Heritage",
    countryOfOrigin: "India",
    rating: 4.9,
    numReviews: 28,
    isTrending: true,
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    tags: ["Banarasi", "Silk", "Bridal Saree", "Red Saree", "Wedding Wear"],
    seo: {
      metaTitle: "Royal Crimson Banarasi Zari Silk Saree | SAVI Online",
      metaDescription: "Shop authentic handloom Banarasi silk saree with gold zari work online at SAVI.",
      keywords: ["Banarasi Saree", "Silk Saree", "Bridal Saree India"],
    },
  },
  {
    productName: "Golden Mustard Kanjivaram Brocade Saree",
    slug: "golden-mustard-kanjivaram-brocade-saree",
    category: "Saree",
    subCategory: "Kanjivaram",
    description: "Lustrous heavy Mulberry silk Kanjivaram saree adorned with korvai weaving pattern and temple zari border.",
    shortDescription: "Heritage Kanjivaram saree woven with real zari thread motifs.",
    price: 22499,
    mrp: 29999,
    costPrice: 11000,
    gstPercent: 5,
    fabricDetails: {
      fabric: "Mulberry Silk",
      weaveType: "Korvai Handloom",
      workType: ["Korvai Weave", "Temple Border", "Gold Zari"],
      occasion: ["Wedding", "Festive", "Temple Rituals"],
      region: "Kanchipuram",
      blouseIncluded: true,
      blouseFabric: "Contrasting Magenta Silk",
      sareeLength: "6.3m",
      washCare: "Dry Clean Only",
    },
    variants: [
      {
        sku: "SAVI-KANJ-MUST-01",
        color: { name: "Mustard Gold", hex: "#E5A93B" },
        size: "Free Size",
        blousePieceSize: "0.8m unstitched",
        stock: 5,
        isAvailable: true,
        images: ["https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800",
    ],
    brand: "SAVI Heritage",
    countryOfOrigin: "India",
    rating: 4.8,
    numReviews: 19,
    isTrending: true,
    isFeatured: true,
    isNewArrival: true,
    isActive: true,
    tags: ["Kanjivaram", "South Silk", "Mustard Yellow", "Temple Saree"],
  },
  {
    productName: "Emerald Velvet Embroidered Bridal Lehenga",
    slug: "emerald-velvet-embroidered-bridal-lehenga",
    category: "Lehenga",
    subCategory: "Bridal Lehenga",
    description: "Opulent micro-velvet bridal lehenga set embellished with intricate dori, sequin, and threadwork embroidery with double dupattas.",
    shortDescription: "Heavy designer bridal lehenga set with choli and net dupatta.",
    price: 45999,
    mrp: 59999,
    costPrice: 22000,
    gstPercent: 12,
    fabricDetails: {
      fabric: "Micro Velvet & Organza",
      weaveType: "Hand Embroidered",
      workType: ["Zardozi", "Sequin Embroidery", "Dori Work"],
      occasion: ["Wedding", "Reception", "Sangeet"],
      region: "Delhi Atelier",
      blouseIncluded: true,
      blouseFabric: "Embroidered Velvet",
      washCare: "Dry Clean Only",
    },
    variants: [
      {
        sku: "SAVI-LEH-EMR-S",
        color: { name: "Emerald Green", hex: "#046307" },
        size: "S",
        blousePieceSize: "Stitched 36",
        stock: 3,
        isAvailable: true,
      },
      {
        sku: "SAVI-LEH-EMR-M",
        color: { name: "Emerald Green", hex: "#046307" },
        size: "M",
        blousePieceSize: "Stitched 38",
        stock: 4,
        isAvailable: true,
      },
      {
        sku: "SAVI-LEH-EMR-L",
        color: { name: "Emerald Green", hex: "#046307" },
        size: "L",
        blousePieceSize: "Stitched 40",
        stock: 2,
        isAvailable: true,
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800",
    ],
    brand: "SAVI Couture",
    countryOfOrigin: "India",
    rating: 5.0,
    numReviews: 12,
    isTrending: false,
    isFeatured: true,
    isNewArrival: true,
    isActive: true,
    tags: ["Bridal Lehenga", "Velvet Lehenga", "Green Lehenga", "Wedding Collection"],
  },
  {
    productName: "Peach Chikankari Georgette Anarkali Suit",
    slug: "peach-chikankari-georgette-anarkali-suit",
    category: "Anarkali",
    subCategory: "Chikankari",
    description: "Graceful Lucknowi hand-crafted chikankari and mukaish work Anarkali suit set with matching palazzo and mukesh embellished net dupatta.",
    shortDescription: "Elegant peach chikankari Anarkali dress set.",
    price: 12499,
    mrp: 15999,
    costPrice: 6000,
    gstPercent: 5,
    fabricDetails: {
      fabric: "Pure Viscose Georgette",
      weaveType: "Hand Chikankari",
      workType: ["Bakhya", "Phanda", "Mukaish Work"],
      occasion: ["Festive", "Haldi", "Day Function"],
      region: "Lucknow",
      blouseIncluded: false,
      washCare: "Dry Clean Only",
    },
    variants: [
      {
        sku: "SAVI-ANK-PCH-M",
        color: { name: "Pastel Peach", hex: "#FFDAB9" },
        size: "M",
        stock: 15,
        isAvailable: true,
      },
      {
        sku: "SAVI-ANK-PCH-L",
        color: { name: "Pastel Peach", hex: "#FFDAB9" },
        size: "L",
        stock: 9,
        isAvailable: true,
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=800",
    ],
    brand: "SAVI Daily Festive",
    countryOfOrigin: "India",
    rating: 4.7,
    numReviews: 45,
    isTrending: true,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    tags: ["Chikankari", "Anarkali", "Pastel Suit", "Lucknowi Work"],
  },
  {
    productName: "Midnight Navy Silk Printed Kurti Set",
    slug: "midnight-navy-silk-printed-kurti-set",
    category: "Kurti",
    subCategory: "Straight Kurti",
    description: "Modern straight fit Chanderi silk kurti with foil print and pants set.",
    shortDescription: "Chanderi Silk Printed Kurti with pants.",
    price: 4999,
    mrp: 6999,
    costPrice: 2200,
    gstPercent: 5,
    fabricDetails: {
      fabric: "Chanderi Silk Blend",
      weaveType: "Powerloom",
      workType: ["Foil Print", "Gotapatti Accent"],
      occasion: ["Casual", "Office Wear", "Small Gatherings"],
      region: "Chanderi",
      washCare: "Gentle Hand Wash",
    },
    variants: [
      {
        sku: "SAVI-KUR-NVY-S",
        color: { name: "Navy Blue", hex: "#000080" },
        size: "S",
        stock: 2, // Low stock for testing alert!
        isAvailable: true,
      },
      {
        sku: "SAVI-KUR-NVY-XL",
        color: { name: "Navy Blue", hex: "#000080" },
        size: "XL",
        stock: 1, // Low stock!
        isAvailable: true,
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800",
    ],
    brand: "SAVI Everyday",
    countryOfOrigin: "India",
    rating: 4.5,
    numReviews: 32,
    isTrending: false,
    isFeatured: false,
    isNewArrival: true,
    isActive: true,
    tags: ["Kurti Set", "Navy Blue", "Chanderi", "Workwear"],
  },
];

export const seedOrders = [
  {
    orderNumber: "ORD-2026-8891",
    customer: { name: "Priya Sharma", email: "priya.sharma@example.com", phone: "+91 98201 44321" },
    shippingAddress: { street: "402 Palm Beach Towers, Worli", city: "Mumbai", state: "Maharashtra", pincode: "400018" },
    items: [
      { productName: "Royal Crimson Banarasi Zari Silk Saree", sku: "SAVI-BAN-CRIMSON-01", color: "Crimson Red", size: "Free Size", price: 18999, quantity: 1, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800" }
    ],
    subtotal: 18999,
    gstAmount: 950,
    discountAmount: 1000,
    shippingFee: 0,
    totalAmount: 18949,
    paymentStatus: "Paid",
    paymentMethod: "Razorpay",
    paymentTxnId: "pay_Rzp992817263",
    shippingStatus: "Shipped",
    trackingNumber: "DEL202699812",
    courierPartner: "Delhivery Express",
    timeline: [
      { status: "Pending", title: "Order Placed", description: "Payment verified successfully via Razorpay.", timestamp: new Date(Date.now() - 86400000 * 2) },
      { status: "Packed", title: "Packed & Sealed", description: "Quality check completed at Surat Warehouse.", timestamp: new Date(Date.now() - 86400000) },
      { status: "Shipped", title: "In Transit", description: "Package handed over to Delhivery Courier.", timestamp: new Date() },
    ]
  },
  {
    orderNumber: "ORD-2026-8892",
    customer: { name: "Ananya Roy", email: "ananya.roy@example.com", phone: "+91 98711 00293" },
    shippingAddress: { street: "74 Park Street, Flat 3B", city: "Kolkata", state: "West Bengal", pincode: "700016" },
    items: [
      { productName: "Golden Mustard Kanjivaram Brocade Saree", sku: "SAVI-KANJ-MUST-01", color: "Mustard Gold", size: "Free Size", price: 22499, quantity: 1, image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800" }
    ],
    subtotal: 22499,
    gstAmount: 1125,
    discountAmount: 0,
    shippingFee: 0,
    totalAmount: 23624,
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    paymentTxnId: "upi_9921048821",
    shippingStatus: "Delivered",
    trackingNumber: "BD99281022",
    courierPartner: "BlueDart Express",
    timeline: [
      { status: "Pending", title: "Order Placed", timestamp: new Date(Date.now() - 86400000 * 5) },
      { status: "Delivered", title: "Delivered to Customer", timestamp: new Date(Date.now() - 86400000 * 1) },
    ]
  },
  {
    orderNumber: "ORD-2026-8893",
    customer: { name: "Kavita Reddy", email: "kavita.reddy@example.com", phone: "+91 94402 11982" },
    shippingAddress: { street: "Jubilee Hills Rd 12", city: "Hyderabad", state: "Telangana", pincode: "500033" },
    items: [
      { productName: "Emerald Velvet Embroidered Bridal Lehenga", sku: "SAVI-LEH-EMR-M", color: "Emerald Green", size: "M", price: 45999, quantity: 1, image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800" }
    ],
    subtotal: 45999,
    gstAmount: 5519,
    discountAmount: 2500,
    shippingFee: 0,
    totalAmount: 49018,
    paymentStatus: "Paid",
    paymentMethod: "Razorpay",
    paymentTxnId: "pay_Rzp100092182",
    shippingStatus: "Packed",
    trackingNumber: "DEL77291002",
    courierPartner: "Shiprocket Express",
    timeline: [
      { status: "Pending", title: "Order Placed", timestamp: new Date(Date.now() - 86400000) },
      { status: "Packed", title: "Custom Alterations & Packaging", timestamp: new Date() },
    ]
  }
];

export const seedCustomers = [
  {
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 98201 44321",
    city: "Mumbai",
    state: "Maharashtra",
    totalOrders: 14,
    lifetimeValue: 215000,
    segment: "VIP",
    loyaltyPoints: 3450,
    notes: "Prefers pure Katan silk sarees with unstitched blouse pieces.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
  },
  {
    name: "Ananya Roy",
    email: "ananya.roy@example.com",
    phone: "+91 98711 00293",
    city: "Kolkata",
    state: "West Bengal",
    totalOrders: 6,
    lifetimeValue: 88500,
    segment: "Regular",
    loyaltyPoints: 1200,
    notes: "Loves Kanjivaram and Chanderi weaves.",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
  },
  {
    name: "Kavita Reddy",
    email: "kavita.reddy@example.com",
    phone: "+91 94402 11982",
    city: "Hyderabad",
    state: "Telangana",
    totalOrders: 2,
    lifetimeValue: 49000,
    segment: "VIP",
    loyaltyPoints: 950,
    notes: "High value bridal lehenga buyer.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
  },
];

export const seedCollections = [
  {
    name: "Heritage Banarasi Collection",
    title: "Heritage Banarasi Collection",
    slug: "heritage-banarasi-collection",
    description: "Timeless hand-woven Banarasi silk sarees from master artisans of Kashi.",
    bannerImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200",
    thumbnail: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
    isFeatured: true,
    isVisible: true,
    productsCount: 42,
    seoTitle: "Authentic Banarasi Silk Sarees Online | SAVI",
    seoDescription: "Shop authentic Banarasi silk sarees direct from Varanasi handloom weavers.",
  },
  {
    name: "Bridal Couture & Lehengas",
    title: "Bridal Couture & Lehengas",
    slug: "bridal-couture-lehengas",
    description: "Opulent hand-embroidered velvet and silk lehengas crafted for royal celebrations.",
    bannerImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1200",
    thumbnail: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400",
    isFeatured: true,
    isVisible: true,
    productsCount: 28,
  },
  {
    name: "Royal Kanjivaram Silks",
    title: "Royal Kanjivaram Silks",
    slug: "royal-kanjivaram-silks",
    description: "Lustrous heavy Mulberry silk Kanjivaram sarees with real zari korvai borders.",
    bannerImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1200",
    thumbnail: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400",
    isFeatured: true,
    isVisible: true,
    productsCount: 35,
  },
];

export const seedJournals = [
  {
    title: "The Art of Kadwa Weaving: Inside Banaras Handlooms",
    slug: "art-of-kadwa-weaving-banaras",
    content: "Kadwa is the most intricate handloom technique where each motif is individually woven into the fabric without any floating threads on the reverse...",
    excerpt: "Discover the centuries-old Kadwa technique practiced by Varanasi's finest master weavers.",
    bannerImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
    author: "Editorial Curator",
    category: "Craftsmanship",
    tags: ["Banarasi", "Handloom", "Textile Art"],
    status: "Published",
    publishedAt: new Date(),
    readingTime: "4 min read",
    isFeatured: true,
    viewsCount: 1420,
    likesCount: 210,
    commentsCount: 18,
  },
  {
    title: "How to Choose the Perfect Bridal Lehenga Color for Your Skin Tone",
    slug: "choose-perfect-bridal-lehenga-color",
    content: "From deep crimson red to pastel peach and emerald velvet, choosing your dream bridal lehenga requires understanding undertones...",
    excerpt: "Complete style guide for 2026 brides looking for iconic wedding ensembles.",
    bannerImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800",
    author: "SAVI Style Team",
    category: "Bridal Guide",
    tags: ["Bridal Fashion", "Lehenga Guide", "Wedding Trends"],
    status: "Published",
    publishedAt: new Date(Date.now() - 86400000 * 3),
    readingTime: "6 min read",
    isFeatured: false,
    viewsCount: 2890,
    likesCount: 450,
    commentsCount: 34,
  },
];

export const seedReturns = [
  {
    returnNumber: "RET-2026-091",
    orderNumber: "ORD-2026-8810",
    customerName: "Meera Nair",
    customerEmail: "meera.nair@example.com",
    productName: "Midnight Navy Silk Printed Kurti Set",
    reason: "Size / Fit Issue",
    actionRequested: "Replacement",
    images: ["https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400"],
    status: "Pending Approval",
    refundAmount: 4999,
    adminNotes: "Customer requested Size L replacement.",
  },
];

export const seedCoupons = [
  {
    code: "SAVIFESTIVE20",
    type: "Percentage",
    value: 20,
    minOrderValue: 5000,
    maxDiscount: 2500,
    usageLimit: 500,
    timesUsed: 142,
    expiryDate: new Date("2026-12-31"),
    isActive: true,
  },
  {
    code: "WELCOME1000",
    type: "Flat",
    value: 1000,
    minOrderValue: 10000,
    maxDiscount: 1000,
    usageLimit: 1000,
    timesUsed: 310,
    expiryDate: new Date("2026-10-31"),
    isActive: true,
  },
  {
    code: "FREESHIP",
    type: "Free Shipping",
    value: 0,
    minOrderValue: 2000,
    timesUsed: 890,
    expiryDate: new Date("2026-12-31"),
    isActive: true,
  },
];

export const seedDB = async () => {
  try {
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Customer.deleteMany({});
    await Collection.deleteMany({});
    await Journal.deleteMany({});
    await Return.deleteMany({});
    await Coupon.deleteMany({});

    await Product.insertMany(seedProducts);
    await Order.insertMany(seedOrders);
    await Customer.insertMany(seedCustomers);
    await Collection.insertMany(seedCollections);
    await Journal.insertMany(seedJournals);
    await Return.insertMany(seedReturns);
    await Coupon.insertMany(seedCoupons);

    console.log("Database seeded successfully with SAVI Online ethnic fashion data!");
  } catch (error) {
    console.error("Database seed failed:", error);
  }
};
