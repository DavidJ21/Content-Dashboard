"use client";

import { PageHeader } from "@/components/shared/page-header";
import { getContentTypeColor, formatDateDisplay } from "@/lib/utils";
import { useState, useEffect } from "react";
import type { ContentItem } from "@/types";

export default function TimelinePage() {
  const [items, setItems] = useState<ContentItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("cms_content");
    if (saved) {
      const parsed: ContentItem[] = JSON.parse(saved);
      parsed.sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());
      setItems(parsed);
    }
  }, []);

  const groupedByMonth: Record<string, ContentItem[]> = {};
  items.forEach((item) => {
    const date = new Date(item.scheduledDate);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    if (!groupedByMonth[key]) groupedByMonth[key] = [];
    groupedByMonth[key].push(item);
  });

  const sortedMonths = Object.keys(groupedByMonth).sort();

  return (
    <div>
      <PageHeader title="Timeline" description="Visual timeline of content and campaigns" icon="📅" />

      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        {sortedMonths.map((monthKey) => {
          const [year, month] = monthKey.split("-");
          const monthDate = new Date(parseInt(year), parseInt(month) - 1, 1);
          const monthLabel = monthDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
          const monthItems = groupedByMonth[monthKey];

          return (
            <div key={monthKey}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: "var(--color-primary)",
                  }}
                />
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: "bold",
                    color: "var(--color-text-primary)",
                    margin: 0,
                  }}
                >
                  {monthLabel}
                </h2>
                <span style={{ color: "var(--color-text-secondary)", fontSize: "14px" }}>
                  {monthItems.length} item{monthItems.length !== 1 ? "s" : ""}
                </span>
              </div>

              <div
                style={{
                  borderLeft: "2px solid color-mix(in srgb, var(--color-border) 20%, transparent)",
                  paddingLeft: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {monthItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      position: "relative",
                      background: "var(--color-surface-container-high)",
                      border: "1px solid color-mix(in srgb, var(--color-border) 15%, transparent)",
                      borderRadius: "8px",
                      padding: "16px",
                      borderLeft: `4px solid ${getContentTypeColor(item.type)}`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "16px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                          <h3
                            style={{
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "var(--color-text-primary)",
                              margin: 0,
                            }}
                          >
                            {item.title}
                          </h3>
                          <span
                            style={{
                              fontSize: "11px",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              background: `color-mix(in srgb, ${getContentTypeColor(item.type)} 20%, transparent)`,
                              color: getContentTypeColor(item.type),
                              fontWeight: 500,
                              textTransform: "uppercase",
                            }}
                          >
                            {item.type}
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: "14px",
                            color: "var(--color-text-secondary)",
                            margin: "0 0 8px 0",
                          }}
                        >
                          {item.description}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            gap: "16px",
                            fontSize: "12px",
                            color: "var(--color-text-tertiary)",
                          }}
                        >
                          <span>📅 {formatDateDisplay(item.scheduledDate)}</span>
                          <span>👤 {item.author}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card-base" style={{ marginTop: "32px" }}>
        <h3
          style={{
            fontWeight: 600,
            color: "var(--color-text-primary)",
            marginTop: 0,
            marginBottom: "12px",
          }}
        >
          Content Type Legend
        </h3>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          {["blog", "video", "social", "email", "pdf"].map((type) => (
            <div key={type} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "4px",
                  background: getContentTypeColor(type),
                }}
              />
              <span
                style={{
                  fontSize: "14px",
                  color: "var(--color-text-secondary)",
                  textTransform: "capitalize",
                }}
              >
                {type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
