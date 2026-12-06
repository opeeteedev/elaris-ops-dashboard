export type Market = "ALL" | "US" | "UK" | "CA" | "AU";

export const MARKETS: { id: Market; label: string }[] = [
  { id: "ALL", label: "All Markets" },
  { id: "US", label: "US" },
  { id: "UK", label: "UK" },
  { id: "CA", label: "CA" },
  { id: "AU", label: "AU" },
];

export interface KpiValue {
  value: string;
  delta: string;
  deltaLabel: string;
  detail: string;
  trend: "up" | "down" | "neutral";
  sparkline?: number[];
}

export interface KpiCard {
  id: string;
  title: string;
  label: string;
  icon: string;
  accent: "infrared" | "emerald";
  values: Record<Market, KpiValue>;
}

export interface TableColumn<Row extends object = object> {
  key: string;
  label: string;
  render?: (row: Row) => React.ReactNode;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  unitCost: number;
}

export interface Warehouse {
  id: string;
  name: string;
  market: Market;
}

export interface InventoryRow {
  id: string;
  productId: string;
  warehouseId: string;
  market: Market;
  onHand: number;
  dailyVelocity: number;
}

export interface ApprovalRow {
  id: string;
  market: Market;
  vendor: string;
  amount: string;
  type: string;
  status: "ready" | "pending";
  due: string;
}

export interface ActivityRow {
  id: string;
  market: Market;
  time: string;
  source: string;
  event: string;
  status: "success" | "warning";
}

export const KPIS: KpiCard[] = [
  {
    id: "founder-hours",
    title: "Founder Hours Saved",
    label: "This Week",
    icon: "Clock",
    accent: "emerald",
    values: {
      ALL: {
        value: "16.5 hrs",
        delta: "+3.5 hrs",
        deltaLabel: "vs last week",
        trend: "up",
        detail: "via automated ClickUp & 3PL workflows",
        sparkline: [28, 42, 35, 61, 52, 85],
      },
      US: {
        value: "7.2 hrs",
        delta: "+1.4 hrs",
        deltaLabel: "vs last week",
        trend: "up",
        detail: "via automated ClickUp & 3PL workflows",
        sparkline: [22, 31, 24, 38, 34, 42],
      },
      UK: {
        value: "4.1 hrs",
        delta: "+0.9 hrs",
        deltaLabel: "vs last week",
        trend: "up",
        detail: "via automated ClickUp & 3PL workflows",
        sparkline: [14, 22, 19, 28, 25, 31],
      },
      CA: {
        value: "3.0 hrs",
        delta: "+0.6 hrs",
        deltaLabel: "vs last week",
        trend: "up",
        detail: "via automated ClickUp & 3PL workflows",
        sparkline: [11, 16, 13, 20, 17, 22],
      },
      AU: {
        value: "2.2 hrs",
        delta: "+0.6 hrs",
        deltaLabel: "vs last week",
        trend: "up",
        detail: "via automated ClickUp & 3PL workflows",
        sparkline: [9, 13, 11, 16, 14, 16],
      },
    },
  },
  {
    id: "stock-health",
    title: "Global 3PL Stock Health",
    label: "Optimal",
    icon: "Package",
    accent: "infrared",
    values: {
      ALL: {
        value: "91.7%",
        delta: "1 SKU Alert",
        deltaLabel: "UK PEMF Mat — 14 Days Runway",
        trend: "down",
        detail: "1 SKU below reorder threshold",
        sparkline: [96, 94, 93, 92, 91, 91],
      },
      US: {
        value: "96.2%",
        delta: "0 alerts",
        deltaLabel: "All SKUs optimal",
        trend: "up",
        detail: "No reorders required",
        sparkline: [95, 95, 96, 96, 96, 96],
      },
      UK: {
        value: "82.4%",
        delta: "1 SKU Alert",
        deltaLabel: "PEMF Mat — 14 Days Runway",
        trend: "down",
        detail: "Reorder queued",
        sparkline: [85, 84, 83, 83, 82, 82],
      },
      CA: {
        value: "94.1%",
        delta: "0 alerts",
        deltaLabel: "All SKUs optimal",
        trend: "up",
        detail: "No reorders required",
        sparkline: [93, 94, 94, 94, 94, 94],
      },
      AU: {
        value: "89.9%",
        delta: "0 alerts",
        deltaLabel: "All SKUs optimal",
        trend: "up",
        detail: "No reorders required",
        sparkline: [89, 90, 90, 90, 90, 90],
      },
    },
  },
  {
    id: "gorgias-sla",
    title: "Gorgias Support SLA",
    label: "2 Agents",
    icon: "MessageCircle",
    accent: "emerald",
    values: {
      ALL: {
        value: "98.6%",
        delta: "1h 18m",
        deltaLabel: "avg first response • 60-Day Returns tracked",
        trend: "up",
        detail: "SLA target: 99%",
        sparkline: [97, 97.5, 98, 98.2, 98.4, 98.6],
      },
      US: {
        value: "99.1%",
        delta: "1h 04m",
        deltaLabel: "avg first response",
        trend: "up",
        detail: "SLA target: 99%",
        sparkline: [98.5, 98.7, 98.8, 98.9, 99, 99.1],
      },
      UK: {
        value: "97.4%",
        delta: "1h 42m",
        deltaLabel: "avg first response",
        trend: "down",
        detail: "SLA target: 99%",
        sparkline: [98, 97.8, 97.6, 97.5, 97.4, 97.4],
      },
      CA: {
        value: "98.9%",
        delta: "1h 12m",
        deltaLabel: "avg first response",
        trend: "up",
        detail: "SLA target: 99%",
        sparkline: [98.2, 98.4, 98.6, 98.7, 98.8, 98.9],
      },
      AU: {
        value: "98.2%",
        delta: "1h 22m",
        deltaLabel: "avg first response",
        trend: "up",
        detail: "SLA target: 99%",
        sparkline: [97.5, 97.7, 97.9, 98, 98.1, 98.2],
      },
    },
  },
  {
    id: "approvals",
    title: "Mercury & Supplier Approvals",
    label: "Ready",
    icon: "CreditCard",
    accent: "emerald",
    values: {
      ALL: {
        value: "2 Ready",
        delta: "$14,200",
        deltaLabel: "Reconciled & triple-checked for 1-click sign-off",
        trend: "up",
        detail: "Mercury • Supplier invoices",
        sparkline: [0, 1, 1, 1, 2, 2],
      },
      US: {
        value: "1 Ready",
        delta: "$8,400",
        deltaLabel: "Reconciled for 1-click sign-off",
        trend: "neutral",
        detail: "Mercury invoice",
        sparkline: [0, 0, 0, 1, 1, 1],
      },
      UK: {
        value: "0 Ready",
        delta: "$0",
        deltaLabel: "No items pending",
        trend: "neutral",
        detail: "None this week",
        sparkline: [0, 0, 0, 0, 0, 0],
      },
      CA: {
        value: "1 Ready",
        delta: "$5,800",
        deltaLabel: "Reconciled for 1-click sign-off",
        trend: "up",
        detail: "3PL Flexport invoice",
        sparkline: [0, 0, 1, 1, 1, 1],
      },
      AU: {
        value: "0 Ready",
        delta: "$0",
        deltaLabel: "No items pending",
        trend: "neutral",
        detail: "None this week",
        sparkline: [0, 0, 0, 0, 0, 0],
      },
    },
  },
];

export const PRODUCTS: Product[] = [
  { id: "pemf-01", sku: "EL-PEMF-01", name: "Elaris PEMF Therapy Mat", unitCost: 299 },
  { id: "red-02", sku: "EL-RED-02", name: "Elaris Red & Infrared Therapy Mat", unitCost: 199 },
  { id: "sauna-03", sku: "EL-SAUNA-03", name: "Elaris Infrared Sauna Blanket", unitCost: 149 },
  { id: "lux-04", sku: "EL-LUX-04", name: "Elaris 10,000 Lux Light Therapy Lamp", unitCost: 89 },
];

export const WAREHOUSES: Warehouse[] = [
  { id: "us-3pl", name: "US 3PL", market: "US" },
  { id: "uk-3pl", name: "UK 3PL", market: "UK" },
  { id: "ca-3pl", name: "CA 3PL", market: "CA" },
  { id: "au-3pl", name: "AU 3PL", market: "AU" },
];

export const INVENTORY_ROWS: InventoryRow[] = [
  { id: "EL-PEMF-01::us-3pl", productId: "pemf-01", warehouseId: "us-3pl", market: "US", onHand: 1200, dailyVelocity: 30 },
  { id: "EL-PEMF-01::uk-3pl", productId: "pemf-01", warehouseId: "uk-3pl", market: "UK", onHand: 280, dailyVelocity: 20 },
  { id: "EL-PEMF-01::ca-3pl", productId: "pemf-01", warehouseId: "ca-3pl", market: "CA", onHand: 500, dailyVelocity: 25 },
  { id: "EL-PEMF-01::au-3pl", productId: "pemf-01", warehouseId: "au-3pl", market: "AU", onHand: 300, dailyVelocity: 15 },
  { id: "EL-RED-02::us-3pl", productId: "red-02", warehouseId: "us-3pl", market: "US", onHand: 900, dailyVelocity: 25 },
  { id: "EL-RED-02::uk-3pl", productId: "red-02", warehouseId: "uk-3pl", market: "UK", onHand: 400, dailyVelocity: 20 },
  { id: "EL-RED-02::ca-3pl", productId: "red-02", warehouseId: "ca-3pl", market: "CA", onHand: 350, dailyVelocity: 15 },
  { id: "EL-RED-02::au-3pl", productId: "red-02", warehouseId: "au-3pl", market: "AU", onHand: 200, dailyVelocity: 10 },
  { id: "EL-SAUNA-03::us-3pl", productId: "sauna-03", warehouseId: "us-3pl", market: "US", onHand: 800, dailyVelocity: 20 },
  { id: "EL-SAUNA-03::uk-3pl", productId: "sauna-03", warehouseId: "uk-3pl", market: "UK", onHand: 300, dailyVelocity: 15 },
  { id: "EL-SAUNA-03::ca-3pl", productId: "sauna-03", warehouseId: "ca-3pl", market: "CA", onHand: 450, dailyVelocity: 18 },
  { id: "EL-SAUNA-03::au-3pl", productId: "sauna-03", warehouseId: "au-3pl", market: "AU", onHand: 420, dailyVelocity: 20 },
  { id: "EL-LUX-04::us-3pl", productId: "lux-04", warehouseId: "us-3pl", market: "US", onHand: 1500, dailyVelocity: 40 },
  { id: "EL-LUX-04::uk-3pl", productId: "lux-04", warehouseId: "uk-3pl", market: "UK", onHand: 600, dailyVelocity: 30 },
  { id: "EL-LUX-04::ca-3pl", productId: "lux-04", warehouseId: "ca-3pl", market: "CA", onHand: 400, dailyVelocity: 20 },
  { id: "EL-LUX-04::au-3pl", productId: "lux-04", warehouseId: "au-3pl", market: "AU", onHand: 250, dailyVelocity: 12 },
];

export const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));
export const WAREHOUSE_BY_ID = new Map(WAREHOUSES.map((w) => [w.id, w]));

export function runwayDays(row: InventoryRow): number {
  return row.onHand / row.dailyVelocity;
}

export function runwayStatus(runway: number): "optimal" | "warning" | "critical" {
  if (runway < 18) return "critical";
  if (runway <= 30) return "warning";
  return "optimal";
}

export function reorderQtyFor60Days(row: InventoryRow, product: Product): number {
  return Math.max(0, Math.ceil(product.unitCost > 0 ? row.dailyVelocity * 60 - row.onHand : row.dailyVelocity * 60 - row.onHand));
}

export const APPROVAL_ROWS: ApprovalRow[] = [
  {
    id: "apr-1",
    market: "US",
    vendor: "Mercury Payments",
    amount: "$8,400",
    type: "Supplier Invoice",
    status: "ready",
    due: "Today",
  },
  {
    id: "apr-2",
    market: "CA",
    vendor: "Flexport 3PL",
    amount: "$5,800",
    type: "Freight Invoice",
    status: "ready",
    due: "Dec 8",
  },
  {
    id: "apr-3",
    market: "ALL",
    vendor: "Gorgias",
    amount: "$2,100",
    type: "Platform Fee",
    status: "pending",
    due: "Dec 10",
  },
];

export const ACTIVITY_ROWS: ActivityRow[] = [
  {
    id: "act-1",
    market: "US",
    time: "2m ago",
    source: "ClickUp",
    event: "Sprint closed — Q4 3PL migration",
    status: "success",
  },
  {
    id: "act-2",
    market: "ALL",
    time: "14m ago",
    source: "Shopify",
    event: "Order sync batch #4482 processed",
    status: "success",
  },
  {
    id: "act-3",
    market: "UK",
    time: "45m ago",
    source: "Gorgias",
    event: "60-day returns ticket export",
    status: "success",
  },
  {
    id: "act-4",
    market: "ALL",
    time: "2h ago",
    source: "3PL Flexport",
    event: "Stock level sync",
    status: "warning",
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
}

export const TEAM: TeamMember[] = [
  { id: "sarah", name: "Sarah", role: "Support Agent" },
  { id: "liam", name: "Liam", role: "Support Agent" },
];

export const CSAT = 4.8;

export interface EscalationCard {
  id: string;
  title: string;
  body: string;
  clickUpRef: string;
  clickUpLabel: string;
  color: "infrared" | "emerald" | "muted";
}

export const ESCALATIONS: EscalationCard[] = [
  {
    id: "ops-114",
    title: "Easy Returns • UK 3PL Grading",
    body: "4 PEMF Mat returns awaiting Grade-A refurbishment inspection",
    clickUpRef: "#OPS-114",
    clickUpLabel: "Due Today",
    color: "infrared",
  },
  {
    id: "ops-118",
    title: "Gorgias Tag Spike • Power Adapter",
    body: "3 AU orders flagged plug-type question",
    clickUpRef: "#OPS-118",
    clickUpLabel: "Assigned: Sarah",
    color: "emerald",
  },
  {
    id: "ops-121",
    title: "2-Year Warranty Claim • Controller",
    body: "Replacement controller approved & synced to Shopify",
    clickUpRef: "#OPS-121",
    clickUpLabel: "Auto-logged",
    color: "muted",
  },
];

export interface InvoiceRow {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  amountCents: number;
}

export const INVOICES: InvoiceRow[] = [
  {
    id: "inv-uk-3pl",
    title: "UK 3PL Monthly Pick, Pack & Storage Invoice",
    subtitle: "Matched against 412 Shopify UK fulfillments • 0 discrepancies",
    amount: "$4,850.00",
    amountCents: 485000,
  },
  {
    id: "inv-factory-deposit",
    title: "Factory Deposit (30%) — Red Light Mat Restock",
    subtitle: "PO #2026-041 verified against supplier proforma",
    amount: "$9,350.00",
    amountCents: 935000,
  },
];
