import { LOCS, DCBOS } from "../data/constants";
import { CUSTS } from "../data/generate";

export const getMyOrders = (role, orders) => {
  if (role === "super_admin") return orders;
  if (role === "multi_admin") return orders.filter((o) => o.did === "d1");
  if (role === "admin") return orders.filter((o) => o.lid === "VA01");
  return orders.filter((o) => o.did === "d1").slice(0, 40);
};

export const getMyLocs = (role) => {
  if (role === "super_admin") return LOCS;
  if (role === "multi_admin") return LOCS.filter((l) => l.did === "d1");
  if (role === "admin") return LOCS.filter((l) => l.id === "VA01");
  return [];
};

export const getMyCustomers = (role) => {
  if (role === "super_admin") return CUSTS;
  if (role === "multi_admin" || role === "admin")
    return CUSTS.filter((c) => c.did === "d1");
  return [];
};

export const getNavItems = (role) => {
  if (role === "customer") return [{ id: "dashboard", icon: "◫", label: "My Orders" }];
  const b = [
    { id: "dashboard", icon: "◫", label: "Dashboard" },
    { id: "pos", icon: "◉", label: "New Order" },
    { id: "orders", icon: "☰", label: "Orders" },
    { id: "customers", icon: "◎", label: "Customers" },
  ];
  if (role !== "employee") b.push({ id: "settings", icon: "⚙", label: "Settings" });
  return b;
};
