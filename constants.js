import { D, CL } from "./theme";

export const SERVICES = [
  { id: "dc", name: "Dry Clean", icon: "✦", price: 8.99 },
  { id: "laundry", name: "Wash & Fold", icon: "◎", price: 3.99 },
  { id: "press", name: "Press Only", icon: "▣", price: 4.99 },
  { id: "shirt", name: "Shirt Laundry", icon: "◈", price: 3.49 },
  { id: "stain", name: "Stain Treat", icon: "◇", price: 5.99 },
  { id: "alter", name: "Alterations", icon: "✂", price: 14.99 },
  { id: "rush", name: "Rush", icon: "⚡", price: 7.99 },
  { id: "wedding", name: "Wedding Dress", icon: "♢", price: 199.99 },
];

export const GARMENTS = [
  "Dress Shirt", "Blouse", "Pants", "Jeans", "Suit", "Jacket",
  "Coat", "Dress", "Skirt", "Sweater", "Comforter", "Blanket",
  "Curtains", "Uniform",
];

export const STAGES = [
  { id: "received", label: "Received", color: D.accent },
  { id: "tagged", label: "Tagged", color: "#8B5CF6" },
  { id: "cleaning", label: "Cleaning", color: D.warning },
  { id: "pressing", label: "Pressing", color: "#F97316" },
  { id: "qc", label: "QC", color: "#EC4899" },
  { id: "ready", label: "Ready", color: D.success },
  { id: "picked_up", label: "Picked Up", color: D.textDim },
];

export const DCBOS = [
  { id: "d1", name: "Premier Cleaners" },
  { id: "d2", name: "SparkleWash Co." },
  { id: "d3", name: "Crystal Clear DC" },
  { id: "d4", name: "Metro Fresh" },
];

export const LOCS = [
  { id: "VA01", did: "d1", name: "Arlington Main" },
  { id: "VA02", did: "d1", name: "Fairfax Plaza" },
  { id: "VA03", did: "d1", name: "Tysons Corner" },
  { id: "MD01", did: "d2", name: "Bethesda" },
  { id: "MD02", did: "d2", name: "Silver Spring" },
  { id: "DC01", did: "d3", name: "Georgetown" },
  { id: "VA04", did: "d4", name: "Reston" },
];

export const PLANS = [
  {
    id: "starter", name: "Starter", sub: "1 Location",
    price: 99, disc: 49, locs: 1,
    feats: ["1 Location", "Up to 6 Employees", "Full POS", "CRM & Loyalty", "SMS Notifications", "Reports", "Email Support"],
  },
  {
    id: "pro", name: "Professional", sub: "Up to 3 Locations",
    price: 199, disc: 99, locs: 3, popular: true,
    feats: ["Up to 3 Locations", "6 Emp/Location", "Multi-Loc Dashboard", "Analytics", "Promotions", "Co-Admin Roles", "Priority Support"],
  },
  {
    id: "enterprise", name: "Enterprise", sub: "Up to 5 Locations",
    price: 299, disc: 149, locs: 5,
    feats: ["Up to 5 Locations", "6 Emp/Location", "Custom Workflows", "Delivery Mgmt", "Incident Tracking", "Dedicated Manager", "Phone Support"],
  },
];

export const FEATURES = [
  { icon: "◉", t: "Lightning-Fast POS", d: "Order intake in seconds with garment selection, photos, and SMS." },
  { icon: "⟳", t: "Order Pipeline", d: "Customizable stages with real-time tracking and drill-down." },
  { icon: "◎", t: "Customer CRM", d: "Full profiles with history, loyalty, and preferences." },
  { icon: "◫", t: "Multi-Location Dashboard", d: "Aggregate view across all locations with date filters." },
  { icon: "⚙", t: "Role-Based Access", d: "Super Admin, Admin, Co-Admin, Location Admin, Employee." },
  { icon: "▤", t: "Reports & Analytics", d: "Revenue by service, location, employee. Clickable stats." },
  { icon: "✦", t: "Promotions & Loyalty", d: "Promo codes, discounts, tiered loyalty programs." },
  { icon: "⚡", t: "Pickup & Delivery", d: "Reminders, customer portal, delivery tracking." },
];

export const TESTIMONIALS = [
  { n: "James W.", r: "Premier, 3 locs", q: "Pickup reminders cut unclaimed orders by 40%." },
  { n: "Maria G.", r: "SparkleWash, 2 locs", q: "Multi-location dashboard saves me 10+ hours/week." },
  { n: "David K.", r: "Crystal Clear DC", q: "Staff learned POS in 30 minutes." },
  { n: "Emily B.", r: "Metro Fresh", q: "At $49/mo, Starter pays for itself in a week." },
];

export const DEMO_EMAIL = "ted@customer.com";
export const DEMO_PASS = "Customers7Rule";

export const LOGIN_ROLES = [
  { id: "customer", label: "Customer", desc: "View orders & track status", icon: "○", color: CL.accent },
  { id: "admin", label: "Admin (Single)", desc: "Manage one location", icon: "◆", color: "#9B6DFF" },
  { id: "multi_admin", label: "Admin (Multi-Store)", desc: "Manage multiple locations", icon: "◆◆", color: "#7C3AED" },
  { id: "super_admin", label: "Super Admin", desc: "Platform owner, all DCBOs", icon: "⬡", color: CL.coral },
];

export const PP = 10; // items per page
