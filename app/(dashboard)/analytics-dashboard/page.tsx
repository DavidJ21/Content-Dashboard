"use client";

import { PageHeader } from "@/components/shared/page-header";
import { formatNumber, formatPercent } from "@/lib/utils";
import { useState, useEffect } from "react";
import type { MetricData } from "@/types";

export default function AnalyticsDashboardPage() {
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [dateRange, setDateRange] = useState<"7d" | "30d" | "90d">("30d");

  useEffect(() => {
    const saved = localStorage.getItem("cms_metrics");
    if (saved) {
      setMetrics(JSON.parse(saved));
    }
  }, []);

  const days = dateRange === "7d" ? 7 : dateRange === "30d" ? 30 : 90;
  const rangeMetrics = metrics.slice(-days);

  const sumKey = (key: keyof MetricData) =>
    rangeMetrics.reduce((s, m) => s + (typeof m[key] === "number" ? (m[key] as number) : 0), 0);

  const avgKey = (key: keyof MetricData) =>
    rangeMetrics.length === 0 ? 0 : sumKey(key) / rangeMetrics.length;

  const trendKey = (key: keyof MetricData) => {
    if (rangeMetrics.length < 2) return 0;
    const mid = Math.floor(rangeMetrics.length / 2);
    const first = rangeMetrics.slice(0, mid);
    const second = rangeMetrics.slice(mid);
    const firstAvg = first.length
      ? first.reduce((s, m) => s + (m[key] as number), 0) / first.length
      : 0;
    const secondAvg = second.length
      ? second.reduce((s, m) => s + (m[key] as number), 0) / second.length
      : 0;
    return firstAvg === 0 ? 0 : Math.round(((secondAvg - firstAvg) / firstAvg) * 100);
  };

  const KpiCard = ({
    label,
    value,
    trend,
    icon,
  }: {
    label: string;
    value: string;
    trend: number;
    icon: string;
  }) => (
    <div className="card-base">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
        <div>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", margin: "0 0 4px 0" }}>
            {label}
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "var(--color-text-primary)", margin: 0 }}>
            {value}
          </p>
        </div>
        <span style={{ fontSize: "30px" }}>{icon}</span>
      </div>
      <div
        style={{
          fontSize: "14px",
          fontWeight: 500,
          color: trend >= 0 ? "var(--color-success)" : "var(--color-error)",
        }}
      >
        {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}% vs previous period
      </div>
    </div>
  );

  const maxViews = rangeMetrics.length > 0 ? Math.max(...rangeMetrics.map((m) => m.views)) : 1;

  return (
    <div>
      <PageHeader title="Analytics Dashboard" description="Track content and ads performance" icon="📈">
        <div style={{ display: "flex", gap: "8px" }}>
          {(["7d", "30d", "90d"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={dateRange === range ? "btn-primary" : "btn-secondary"}
              style={{ fontSize: "14px" }}
            >
              Last {range}
            </button>
          ))}
        </div>
      </PageHeader>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        <KpiCard label="Total Views" value={formatNumber(sumKey("views"))} trend={trendKey("views")} icon="👀" />
        <KpiCard label="Total Clicks" value={formatNumber(sumKey("clicks"))} trend={trendKey("clicks")} icon="🖱️" />
        <KpiCard label="Avg Engagement" value={formatPercent(avgKey("engagement"), 1)} trend={trendKey("engagement")} icon="💬" />
        <KpiCard label="Total Shares" value={formatNumber(sumKey("shares"))} trend={trendKey("shares")} icon="🔗" />
      </div>

      <div className="card-base" style={{ marginBottom: "32px" }}>
        <h2
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "var(--color-text-primary)",
            marginTop: 0,
            marginBottom: "16px",
          }}
        >
          Views Over Time
        </h2>
        <div
          style={{
            height: "240px",
            display: "flex",
            alignItems: "flex-end",
            gap: "4px",
            background: "var(--color-surface-container)",
            borderRadius: "8px",
            padding: "16px",
          }}
        >
          {rangeMetrics.map((metric, idx) => {
            const height = (metric.views / maxViews) * 100;
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  background: "linear-gradient(to top, var(--color-primary), var(--color-primary-dim))",
                  borderRadius: "4px 4px 0 0",
                  height: `${height}%`,
                  minHeight: "4px",
                  cursor: "pointer",
                  transition: "opacity 0.2s",
                }}
                title={`${metric.date}: ${formatNumber(metric.views)} views`}
              />
            );
          })}
        </div>
        <p style={{ fontSize: "14px", color: "var(--color-text-tertiary)", marginTop: "8px", marginBottom: 0 }}>
          Showing {rangeMetrics.length} days of data
        </p>
      </div>

      <div className="card-base">
        <h2
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "var(--color-text-primary)",
            marginTop: 0,
            marginBottom: "16px",
          }}
        >
          Recent Performance
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", fontSize: "14px", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-border) 15%, transparent)" }}>
                <th style={{ textAlign: "left", padding: "12px", fontWeight: 600, color: "var(--color-text-primary)" }}>Date</th>
                <th style={{ textAlign: "right", padding: "12px", fontWeight: 600, color: "var(--color-text-primary)" }}>Views</th>
                <th style={{ textAlign: "right", padding: "12px", fontWeight: 600, color: "var(--color-text-primary)" }}>Clicks</th>
                <th style={{ textAlign: "right", padding: "12px", fontWeight: 600, color: "var(--color-text-primary)" }}>Engagement</th>
                <th style={{ textAlign: "right", padding: "12px", fontWeight: 600, color: "var(--color-text-primary)" }}>Shares</th>
              </tr>
            </thead>
            <tbody>
              {rangeMetrics
                .slice(-10)
                .reverse()
                .map((m, idx) => (
                  <tr key={idx} style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-border) 10%, transparent)" }}>
                    <td style={{ padding: "12px", color: "var(--color-text-secondary)" }}>{m.date}</td>
                    <td style={{ padding: "12px", textAlign: "right", color: "var(--color-text-primary)" }}>
                      {formatNumber(m.views)}
                    </td>
                    <td style={{ padding: "12px", textAlign: "right", color: "var(--color-text-primary)" }}>
                      {formatNumber(m.clicks)}
                    </td>
                    <td style={{ padding: "12px", textAlign: "right", color: "var(--color-text-primary)" }}>
                      {formatPercent(m.engagement, 1)}
                    </td>
                    <td style={{ padding: "12px", textAlign: "right", color: "var(--color-text-primary)" }}>
                      {formatNumber(m.shares)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
