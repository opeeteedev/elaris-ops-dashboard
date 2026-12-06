"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  MessageCircle,
  Package,
  Play,
  X,
} from "lucide-react";

import {
  APPROVAL_ROWS,
  ACTIVITY_ROWS,
  CSAT,
  ESCALATIONS,
  INVENTORY_ROWS,
  INVOICES,
  KPIS,
  MARKETS,
  PRODUCT_BY_ID,
  TEAM,
  WAREHOUSE_BY_ID,
  type ApprovalRow,
  type ActivityRow,
  type EscalationCard,
  type InvoiceRow,
  type InventoryRow,
  type KpiCard,
  type KpiValue,
  type Market,
  type Product,
  type TableColumn,
  type TeamMember,
  type Warehouse,
  runwayDays,
  runwayStatus,
  reorderQtyFor60Days,
} from "@/lib/elarisData";

const ICON_MAP: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  MessageCircle,
  Package,
  Play,
  Copy,
  X,
};

function MiniSparkline({
  points = [],
  color,
}: {
  points?: number[];
  color: "emerald" | "infrared";
}) {
  if (points.length < 2) return null;

  const max = Math.max(...points);
  const coords = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * 100;
      const y = 100 - (p / max) * 60;
      return `${x},${y}`;
    })
    .join(" ");

  const stroke =
    color === "emerald" ? "text-elaris-emerald" : "text-elaris-infrared";

  return (
    <svg
      className={`w-16 h-3 ${stroke}`}
      viewBox="0 0 100 100"
      fill="none"
    >
      <polyline
        points={coords}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ApprovalBadge({ status }: { status: ApprovalRow["status"] }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
      status === "ready"
        ? "bg-emerald-50 border-emerald-100 text-emerald-700"
        : "bg-[#FDF0EC] border-[#FED7D2] text-elaris-infrared"
    }`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function ActivityBadge({ status }: { status: ActivityRow["status"] }) {
  return (
    <span className={`flex items-center gap-1.5 text-[10px] font-semibold ${
      status === "success"
        ? "text-emerald-600"
        : "text-elaris-infrared"
    }`}>
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === "success" ? "bg-emerald-600" : "bg-elaris-infrared"
        }`}
      />
      {status === "success" ? "Synced" : "Flagged"}
    </span>
  );
}

function ActionButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-transparent bg-elaris-infrared text-white text-xs font-semibold px-3 py-1.5 hover:bg-elaris-infrared-hover transition-colors active:scale-95"
    >
      {children}
      <ArrowRight className="w-3 h-3" />
    </button>
  );
}

function MarketPills({
  selected,
  onChange,
}: {
  selected: Market;
  onChange: (market: Market) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {MARKETS.map((market) => (
        <button
          key={market.id}
          onClick={() => onChange(market.id)}
          className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
            selected === market.id
              ? "bg-elaris-infrared border-elaris-infrared text-white shadow-sm"
              : "bg-transparent border-elaris-border text-elaris-ink hover:bg-[#F3F2EC]"
          }`}
        >
          {market.label}
        </button>
      ))}
    </div>
  );
}

function KpiCard({ card, value }: { card: KpiCard; value: KpiValue }) {
  const Icon = ICON_MAP[card.icon];
  const accentFill =
    card.accent === "emerald" ? "bg-emerald-50 text-emerald-600" : "bg-[#FDF0EC] text-elaris-infrared";
  const isPositive = value.trend === "up";
  const isNegative = value.trend === "down";

  return (
    <div className="bg-elaris-card border border-elaris-border rounded-3xl p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${accentFill}`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase font-semibold tracking-wider text-elaris-ink-muted">
              {card.label}
            </span>
          </div>
          <h3 className="mt-1.5 text-lg font-semibold text-elaris-ink leading-tight">
            {card.title}
          </h3>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-elaris-ink tracking-tight">
              {value.value}
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5">
            {value.trend === "up" ? (
              <ArrowRight className="w-3.5 h-3.5 text-elaris-emerald" />
            ) : isNegative ? (
              <AlertCircle className="w-3.5 h-3.5 text-elaris-infrared" />
            ) : null}
            <span
              className={`text-xs font-semibold ${
                isPositive
                  ? "text-elaris-emerald"
                  : isNegative
                    ? "text-elaris-infrared"
                    : "text-elaris-ink-muted"
              }`}
            >
              {value.delta}
            </span>
            <span className="text-xs text-elaris-ink-muted">{value.deltaLabel}</span>
          </div>
          <p className="mt-3 text-sm text-elaris-ink-muted leading-relaxed">
            {value.detail}
          </p>
        </div>
        <div className="hidden lg:block">
          <MiniSparkline points={value.sparkline} color={card.accent} />
        </div>
      </div>
    </div>
  );
}

function RunwayPill({ runway }: { runway: number }) {
  const status = runwayStatus(runway);
  const variants: Record<
    "optimal" | "warning" | "critical",
    { bg: string; border: string; text: string }
  > = {
    optimal: { bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-700" },
    warning: { bg: "bg-amber-50", border: "border-amber-100", text: "text-amber-800" },
    critical: { bg: "bg-[#FDF0EC]", border: "border-[#FED7D2]", text: "text-elaris-infrared" },
  };
  const v = variants[status];
  const days = Number.isInteger(runway) ? runway : runway.toFixed(1);
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${v.bg} ${v.border} ${v.text}`}>
      {days} days
    </span>
  );
}

function DataTable<Row extends object>({
  title,
  subtitle,
  columns,
  rows,
  emptyMessage = "No records",
}: {
  title: string;
  subtitle?: string;
  columns: TableColumn<Row>[];
  rows: Row[];
  emptyMessage?: string;
}) {
  return (
    <div className="bg-elaris-card border border-elaris-border rounded-3xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-elaris-ink">{title}</h3>
          {subtitle && <p className="text-xs text-elaris-ink-muted">{subtitle}</p>}
        </div>
        <p className="text-xs text-elaris-ink-muted">{rows.length} {rows.length === 1 ? "item" : "items"}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="text-left pb-3 pr-4 text-[10px] uppercase font-semibold tracking-wider text-elaris-ink-muted"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-elaris-ink divide-y divide-elaris-border">
            {rows.length > 0 ? (
              rows.map((row) => (
                <tr
                  key={((row as { id?: string }).id ?? String(row)) as string}
                  className="hover:bg-[#F3F2EC] transition-colors"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="pb-3 pr-4 align-top"
                    >
                      {column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? "")}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-10 text-center text-elaris-ink-muted"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PoField({ label, value, emphasized }: { label: string; value: string; emphasized?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] uppercase font-semibold tracking-wider text-elaris-ink-muted">
        {label}
      </span>
      <span className={`text-sm ${emphasized ? "text-xl font-bold text-elaris-ink" : "text-elaris-ink"}`}>
        {value}
      </span>
    </div>
  );
}

interface PoDrawerProps {
  open: boolean;
  row: InventoryRow;
  product: Product;
  warehouse: Warehouse;
  onClose: () => void;
  onPush: (message: string) => void;
}

function PoDrawer({ open, row, product, warehouse, onClose, onPush }: PoDrawerProps) {
  const qty = reorderQtyFor60Days(row, product);
  const cost = qty * product.unitCost;
  const run = runwayDays(row);

  const handlePush = () => {
    const taskId = `CK-${Math.floor(Math.random() * 90000) + 10000}`;
    onPush(`Pushed to ClickUp — task ${taskId} created for ${product.name}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/[.40] backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={`fixed right-0 top-0 h-full w-full sm:w-[520px] bg-elaris-card border-l border-elaris-border shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-6 py-4 border-b border-elaris-border flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-elaris-ink">Create ClickUp Purchase Order</h3>
            <p className="text-xs text-elaris-ink-muted">
              {product.name} • {product.sku} — {warehouse.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-elaris-ink-muted hover:bg-[#F3F2EC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="px-6 py-6 space-y-5 overflow-y-auto">
          <PoField label="Supplier" value="Shenzhen MedTech Co." />
          <PoField label="Recommended Reorder Qty (60-day coverage)" value={`${qty} units`} emphasized />
          <PoField label="Estimated Cost" value={new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cost)} emphasized />
          <PoField label="Assigned Owner" value="Ops Manager" />
          <PoField label="On-Hand / Velocity / Runway" value={`${row.onHand.toLocaleString()} units / ${row.dailyVelocity} per day / ${run.toFixed(1)} days`} />
          <div className="pt-2 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-xl border border-elaris-border bg-white text-sm font-semibold text-elaris-ink px-4 py-2.5 hover:bg-[#F3F2EC] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handlePush}
              className="flex-1 rounded-xl bg-elaris-emerald text-white text-sm font-semibold px-4 py-2.5 shadow-sm hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              Push to ClickUp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-elaris-border bg-emerald-900 text-white px-4 py-3 shadow-2xl">
      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
      <p className="text-sm font-medium">{message}</p>
      <button onClick={onDismiss} className="ml-2 text-white/70 hover:text-white">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

interface InventoryActionProps {
  row: InventoryRow;
  queued: Set<string>;
  onCreatePo: (row: InventoryRow) => void;
}

function InventoryAction({ row, queued, onCreatePo }: InventoryActionProps) {
  if (queued.has(row.id)) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 px-2.5 py-0.5 text-[10px] font-semibold">
        <CheckCircle2 className="w-3 h-3" />
        PO Queued
      </span>
    );
  }
  return (
    <ActionButton onClick={() => onCreatePo(row)}>Create ClickUp PO</ActionButton>
  );
}

function TeamPill({ member }: { member: TeamMember }) {
  return (
    <span className="flex items-center gap-2 px-3 py-2 rounded-xl border border-elaris-border bg-white text-sm font-semibold text-elaris-ink">
      <span className="w-2 h-2 rounded-full bg-elaris-emerald"></span>
      <span>{member.name}</span>
      <span className="text-[10px] text-elaris-ink-muted">{member.role}</span>
    </span>
  );
}

function TeamBar({ csat, openEscalations }: { csat: number; openEscalations: number }) {
  return (
    <div className="bg-elaris-card border border-elaris-border rounded-3xl p-4 sm:p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {TEAM.map((member) => (
            <TeamPill key={member.id} member={member} />
          ))}
        </div>
        <div className="flex items-center gap-6 sm:gap-10">
          <div className="flex flex-col items-end sm:text-right">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-elaris-ink-muted">
              CSAT
            </span>
            <span className="text-2xl font-bold text-elaris-ink">{csat}/5</span>
          </div>
          <div className="flex flex-col items-end sm:text-right">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-elaris-ink-muted">
              Open Escalations
            </span>
            <span className={`text-2xl font-bold ${openEscalations > 0 ? "text-elaris-infrared" : "text-elaris-emerald"}`}>
              {openEscalations}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResolvedToggle({ resolved, onToggle }: { resolved: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
        resolved
          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
          : "bg-transparent border-elaris-border text-elaris-ink hover:bg-[#F3F2EC]"
      }`}
    >
      {resolved ? (
        <>
          <CheckCircle2 className="w-3 h-3" />
          Resolved • Verified
        </>
      ) : (
        <>
          <Circle className="w-3 h-3" />
          Mark Resolved
        </>
      )}
    </button>
  );
}

function ClickUpRef({ refId, label, color }: { refId: string; label: string; color: EscalationCard["color"] }) {
  const variants: Record<EscalationCard["color"], { bg: string; border: string; text: string }> = {
    infrared: { bg: "bg-[#FDF0EC]", border: "border-[#FED7D2]", text: "text-elaris-infrared" },
    emerald: { bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-700" },
    muted: { bg: "bg-[#F3F2EC]", border: "border-elaris-border", text: "text-elaris-ink-muted" },
  };
  const v = variants[color];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-bold border ${v.bg} ${v.border} ${v.text}`}>
      {refId}
      <span className="text-[9px] opacity-70">{label}</span>
    </span>
  );
}

function EscalationCardComp({ card, resolved, toggle }: { card: EscalationCard; resolved: boolean; toggle: () => void }) {
  return (
    <div className="bg-elaris-card border border-elaris-border rounded-3xl p-5 shadow-sm">
      <div className="flex justify-between items-start mb-3">
        <ClickUpRef refId={card.clickUpRef} label={card.clickUpLabel} color={card.color} />
      </div>
      <h4 className="text-sm font-semibold text-elaris-ink mb-1">{card.title}</h4>
      <p className="text-sm text-elaris-ink-muted mb-4">{card.body}</p>
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-elaris-ink-muted">Auto-routed to ClickUp</span>
        <ResolvedToggle resolved={resolved} onToggle={toggle} />
      </div>
    </div>
  );
}

function InvoiceItem({ item, approved, onApprove }: { item: InvoiceRow; approved: Set<string>; onApprove: (id: string) => void }) {
  if (approved.has(item.id)) {
    return (
      <div className="flex items-center justify-between bg-emerald-50 border border-emerald-100 rounded-xl p-4">
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-elaris-ink">{item.title}</span>
          <span className="text-[10px] text-elaris-ink-muted">{item.subtitle}</span>
        </div>
        <div className="text-right">
          <span className="font-bold text-elaris-ink">{item.amount}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 px-2.5 py-0.5 text-[10px] font-semibold">
            <CheckCircle2 className="w-3 h-3" />
            Approved & Scheduled
          </span>
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-between bg-elaris-card border border-elaris-border rounded-xl p-4">
      <div className="flex flex-col gap-1">
        <span className="font-semibold text-elaris-ink">{item.title}</span>
        <span className="text-[10px] text-elaris-ink-muted">{item.subtitle}</span>
      </div>
      <div className="text-right">
        <span className="font-bold text-elaris-ink">{item.amount}</span>
        <button onClick={() => onApprove(item.id)} className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-elaris-border bg-white text-sm font-semibold text-elaris-ink px-4 py-2 hover:bg-[#F3F2EC] transition-colors">
          Approve in Mercury
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

function buildBriefingText(): string {
  return [
    "WEEKLY FOUNDER OPERATIONS BRIEFING — Elaris Body",
    "Auto-generated via Claude + Shopify + 3PL + Gorgias Data",
    "",
    "1. IMMEDIATE ACTION NEEDED (2 mins of Founder Time)",
    "  • Approve UK PEMF Mat PO — 250 units today to avoid $1,850 in emergency air-freight fees.",
    "  • Sign off $14,200 in triple-checked Mercury payments.",
    "",
    "2. TIME GIVEN BACK TO FOUNDER",
    "  • 16.5 hours saved this week by automating Easy Returns grading logs, Gorgias tag routing,",
    "    and 3PL Google Sheets reconciliation.",
    "",
    "3. STOREFRONT & CONVERSION CATCH",
    "  • Flagged & queued fix for expired promo countdown timer (00:00:00:00) on elarisbody.com homepage.",
    "",
    "4. NEXT WEEK PRIORITY",
    "  • Finalize Q1 stock buffer for Canada and Australia 3PLs.",
    "",
    "— Elaris Body Ops & AI Command Center",
  ].join("\n");
}

interface FounderBriefModalProps {
  open: boolean;
  onClose: () => void;
  setToast: (message: string) => void;
}

function FounderBriefModal({ open, onClose, setToast }: FounderBriefModalProps) {
  const [copied, setCopied] = useState(false);
  const text = buildBriefingText();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setToast("Briefing copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setToast("Clipboard unavailable");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/[.40] backdrop-blur-sm" onClick={onClose} />
      <div
        className="fixed top-1/2 left-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-elaris-card border border-elaris-border rounded-3xl shadow-2xl flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-elaris-ink tracking-tight">
              Weekly Founder Operations Briefing
            </h2>
            <p className="text-xs text-elaris-ink-muted mt-1">
              Auto-Generated via Claude + Shopify + 3PL + Gorgias Data
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-elaris-ink-muted hover:bg-[#F3F2EC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pb-8 space-y-5 overflow-y-auto max-h-[65vh]">
          <BriefSection
            number={1}
            accent="infrared"
            title="Immediate Action Needed"
            timeLabel="2 mins of founder time"
            items={[
              "Approve UK PEMF Mat PO — 250 units today to avoid $1,850 in emergency air-freight fees.",
              "Sign off $14,200 in triple-checked Mercury payments.",
            ]}
          />
          <BriefSection
            number={2}
            accent="emerald"
            title="Time Given Back to Founder"
            timeLabel="16.5 hours saved this week"
            items={[
              "Automating Easy Returns grading logs, Gorgias tag routing, and 3PL Google Sheets reconciliation.",
            ]}
          />
          <BriefSection
            number={3}
            accent="muted"
            title="Storefront & Conversion Catch"
            timeLabel="Flagged & queued fix"
            items={[
              "Expired promo countdown timer (00:00:00:00) on elarisbody.com homepage.",
            ]}
          />
          <BriefSection
            number={4}
            accent="muted"
            title="Next Week Priority"
            timeLabel=""
            items={["Finalize Q1 stock buffer for Canada and Australia 3PLs."]}
          />
        </div>

        <div className="px-6 pt-4 pb-6 border-t border-elaris-border bg-[#F3F2EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[10px] text-elaris-ink-muted leading-relaxed">
            Auto-generated operations prototype. Review before executing purchases or payments.
          </p>
          <div className="flex gap-3 sm:flex-nowrap">
            <button
              onClick={handleCopy}
              disabled={copied}
              className={`flex items-center gap-2 rounded-xl text-sm font-semibold px-4 py-2.5 shadow-sm transition-colors ${
                copied
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                  : "bg-elaris-infrared text-white border border-transparent hover:bg-elaris-infrared-hover"
              }`}
            >
              {copied ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              {copied ? "Copied!" : "Copy Briefing for Discord / Email"}
            </button>
            <button
              onClick={onClose}
              className="rounded-xl border border-elaris-border bg-white text-sm font-semibold text-elaris-ink px-5 py-2.5 hover:bg-[#F3F2EC] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface BriefSectionProps {
  number: number;
  accent: "infrared" | "emerald" | "muted";
  title: string;
  timeLabel: string;
  items: string[];
}

function BriefSection({ number, accent, title, timeLabel, items }: BriefSectionProps) {
  const accentMap: Record<
    "infrared" | "emerald" | "muted",
    { bg: string; text: string }
  > = {
    infrared: { bg: "bg-elaris-infrared", text: "text-white" },
    emerald: { bg: "bg-elaris-emerald", text: "text-white" },
    muted: { bg: "bg-[#F3F2EC]", text: "text-elaris-ink-muted" },
  };
  const a = accentMap[accent];
  return (
    <div className="border border-elaris-border rounded-xl p-4">
      <div className="flex items-start gap-3">
        <div className={`flex shrink-0 items-center justify-center w-6 h-6 rounded-full ${a.bg} ${a.text} text-[10px] font-bold`}>
          {number}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-elaris-ink-muted">
              {title}
            </span>
            {timeLabel && (
              <span className="text-[10px] font-bold text-elaris-infrared">
                {timeLabel}
              </span>
            )}
          </div>
          <ul className="text-sm text-elaris-ink-muted leading-relaxed space-y-1.5 list-disc pl-5">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [selectedMarket, setSelectedMarket] = useState<Market>("ALL");
  const [poQueued, setPoQueued] = useState<Set<string>>(new Set());
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string } | null>(null);
  const [resolvedEscalations, setResolvedEscalations] = useState<Set<string>>(new Set());
  const [approvedInvoices, setApprovedInvoices] = useState<Set<string>>(new Set());
  const [founderBriefOpen, setFounderBriefOpen] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const filteredRows = useMemo(
    () =>
      INVENTORY_ROWS.filter(
        (row) => selectedMarket === "ALL" || row.market === selectedMarket
      ),
    [selectedMarket]
  );

  const criticalCount = filteredRows.filter(
    (row) => runwayStatus(runwayDays(row)) === "critical"
  ).length;

  const openEscalations = ESCALATIONS.length - resolvedEscalations.size;

  const handleCreatePo = (row: InventoryRow) => {
    setSelectedRowId(row.id);
  };

  const handlePush = (message: string) => {
    setPoQueued((prev) => {
      const next = new Set(prev);
      next.add(selectedRowId as string);
      return next;
    });
    setSelectedRowId(null);
    setToast({ message });
  };

  const handleResolveEscalation = (id: string) => {
    setResolvedEscalations((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleApproveInvoice = (id: string) => {
    setApprovedInvoices((prev) => new Set([...prev, id]));
  };

  const productById = PRODUCT_BY_ID;
  const warehouseById = WAREHOUSE_BY_ID;

  const INVENTORY_COLUMNS: TableColumn<InventoryRow>[] = [
    {
      key: "product",
      label: "Product & SKU",
      render: (row) => {
        const p = productById.get(row.productId);
        return (
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold text-elaris-ink">{p?.name}</span>
            <span className="text-[10px] text-elaris-ink-muted">{p?.sku}</span>
          </div>
        );
      },
    },
    {
      key: "warehouse",
      label: "Warehouse",
      render: (row) => {
        const w = warehouseById.get(row.warehouseId);
        return <span className="text-elaris-ink">{w?.name}</span>;
      },
    },
    {
      key: "onHand",
      label: "On-Hand Units",
      render: (row) => (
        <span className="font-mono text-elaris-ink">{row.onHand.toLocaleString()}</span>
      ),
    },
    {
      key: "velocity",
      label: "Daily Velocity",
      render: (row) => (
        <span className="font-mono text-elaris-ink">{row.dailyVelocity}</span>
      ),
    },
    {
      key: "runway",
      label: "Runway (Days)",
      render: (row) => <RunwayPill runway={runwayDays(row)} />,
    },
    {
      key: "action",
      label: "Action",
      render: (row) => (
        <InventoryAction
          row={row}
          queued={poQueued}
          onCreatePo={handleCreatePo}
        />
      ),
    },
  ];

  const filteredApprovals = useMemo(
    () =>
      APPROVAL_ROWS.filter(
        (row) => selectedMarket === "ALL" || row.market === selectedMarket
      ),
    [selectedMarket]
  );
  const filteredActivity = useMemo(
    () =>
      ACTIVITY_ROWS.filter(
        (row) => selectedMarket === "ALL" || row.market === selectedMarket
      ),
    [selectedMarket]
  );

  const approvalCard = KPIS.find((c) => c.id === "approvals")!;
  const baseApproval = approvalCard.values[selectedMarket];
  const approvedTotalCents = [...approvedInvoices].reduce(
    (sum, id) => sum + (INVOICES.find((i) => i.id === id)?.amountCents ?? 0),
    0
  );
  const approvalValue: KpiValue = {
    ...baseApproval,
    value: `${2 + approvedInvoices.size} Ready`,
    delta: `$${(14200 + approvedTotalCents / 100).toLocaleString()}`,
    trend: approvedInvoices.size > 0 ? "up" : baseApproval.trend,
  };

  return (
    <div className="min-h-screen bg-elaris-bg font-sans antialiased">
      <header className="sticky top-0 z-50 border-b border-elaris-border bg-elaris-card/[.92] backdrop-blur-sm supports-[backdrop-filter:blur]:bg-elaris-card/[.75]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-4 lg:pb-0">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-elaris-border bg-white p-1.5">
                <LayoutDashboard className="w-5 h-5 text-elaris-ink" />
              </div>
              <div className="flex flex-col leading-none">
                <h1 className="text-lg font-bold text-elaris-ink tracking-tight">
                  Elaris Body
                </h1>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-elaris-infrared border border-elaris-infrared/30 bg-elaris-infrared/10 px-2 py-0.5 rounded-full">
                  Ops & AI Command Center
                </span>
              </div>
            </div>

            <div className="flex w-full flex-col lg:flex-row items-center justify-between gap-3 lg:justify-end lg:w-auto">
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-elaris-border bg-[#F3F2EC]">
                <span className="w-2 h-2 rounded-full bg-elaris-emerald animate-pulse"></span>
                <span className="text-xs text-elaris-ink-muted leading-none">
                  Shopify • ClickUp • Gorgias • 3PLs Synced
                </span>
              </div>

              <div className="flex w-full lg:w-auto flex-col sm:flex-row gap-3 lg:gap-4">
                <MarketPills selected={selectedMarket} onChange={setSelectedMarket} />
                <button
                  onClick={() => setFounderBriefOpen(true)}
                  className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-elaris-infrared text-white text-sm font-semibold px-6 py-3 shadow-sm hover:bg-elaris-infrared-hover transition-colors active:scale-95 lg:px-8"
                >
                  Run Monday Founder Brief
                  <Play className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="w-full max-w-[1600px] mx-auto px-4 md:px-8 py-10">
        <section>
          <TeamBar csat={CSAT} openEscalations={openEscalations} />
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-sm font-semibold text-elaris-ink uppercase tracking-wider">
                Key Metrics
              </h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {KPIS.map((card) => {
              const value = card.id === "approvals" ? approvalValue : card.values[selectedMarket];
              return <KpiCard key={card.id} card={card} value={value} />;
            })}
          </div>
        </section>

        {/* Main stacked modules */}
        <section className="mt-12">
          {/* Inventory Table — full width */}
          <DataTable
            title="3PL Inventory & Reorder Planning"
            subtitle={`${criticalCount} SKU below 18-day runway — create a ClickUp PO to replenish`}
            columns={INVENTORY_COLUMNS}
            rows={filteredRows}
          />
        </section>

        {/* Gorgias escalations + Mercury invoices — 2-col grid on desktop */}
        <section className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Escalations */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-sm font-semibold text-elaris-ink uppercase tracking-wider">
                  Live Automated Escalations
                </h2>
                <p className="text-xs text-elaris-ink-muted">
                  Recurring tickets auto-trigger ClickUp tasks — no founder involvement required
                </p>
              </div>
            </div>
            <div className="grid gap-6">
              {ESCALATIONS.map((card) => {
                const resolved = resolvedEscalations.has(card.id);
                return (
                  <EscalationCardComp
                    key={card.id}
                    card={card}
                    resolved={resolved}
                    toggle={() => handleResolveEscalation(card.id)}
                  />
                );
              })}
            </div>
          </div>

          {/* Mercury & Doola Invoice Reconciliation */}
          <div className="bg-elaris-card border border-elaris-border rounded-3xl p-6 shadow-sm">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-elaris-ink">Mercury & Doola Invoice Reconciliation</h3>
              <p className="text-xs text-elaris-ink-muted">Founder 1-click approval for pre-audited supplier invoices</p>
            </div>
            <div className="space-y-3">
              {INVOICES.map((item) => (
                <InvoiceItem
                  key={item.id}
                  item={item}
                  approved={approvedInvoices}
                  onApprove={handleApproveInvoice}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Pending Approvals — full width */}
        <section className="mt-12">
          <DataTable
            title="Pending Approvals"
            columns={[
              { key: "vendor", label: "Vendor" },
              { key: "amount", label: "Amount" },
              { key: "type", label: "Type" },
              {
                key: "status",
                label: "Status",
                render: (row) => <ApprovalBadge status={row.status} />,
              },
              { key: "due", label: "Due" },
              {
                key: "action",
                label: "Action",
                render: () => <ActionButton onClick={() => {}}>Approve</ActionButton>,
              },
            ]}
            rows={filteredApprovals}
          />
        </section>

        {/* Recent Sync Activity — full width */}
        <section className="mt-12">
          <DataTable
            title="Recent Sync Activity"
            columns={[
              { key: "time", label: "Time" },
              { key: "source", label: "Source" },
              { key: "event", label: "Event" },
              { key: "market", label: "Market" },
              {
                key: "status",
                label: "Status",
                render: (row) => <ActivityBadge status={row.status} />,
              },
            ]}
            rows={filteredActivity}
          />
        </section>

        {selectedRowId && (
          <PoDrawer
            open
            row={INVENTORY_ROWS.find((r) => r.id === selectedRowId)!}
            product={productById.get(INVENTORY_ROWS.find((r) => r.id === selectedRowId)!.productId)!}
            warehouse={warehouseById.get(INVENTORY_ROWS.find((r) => r.id === selectedRowId)!.warehouseId)!}
            onClose={() => setSelectedRowId(null)}
            onPush={handlePush}
          />
        )}

        {toast && <Toast message={toast.message} onDismiss={() => setToast(null)} />}
        {founderBriefOpen && (
          <FounderBriefModal
            open={founderBriefOpen}
            onClose={() => setFounderBriefOpen(false)}
            setToast={(message: string) => setToast({ message })}
          />
        )}
      </main>
      <footer className="mt-16 border-t border-elaris-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center justify-between gap-3 text-[10px] uppercase tracking-wider text-elaris-ink-muted">
          <p>Interactive Operations Prototype built with sample data for Elaris Body (Opal Oasis LLC)</p>
          <p>Stack: Shopify, ClickUp, Google Sheets, Gorgias, Easy Returns, Mercury</p>
        </div>
      </footer>
    </div>
  );
}
