"use client";

import { PageHeader } from "@/components/shared/page-header";
import { formatDateDisplay, getContentTypeColor } from "@/lib/utils";
import { useState, useEffect } from "react";
import type { ContentItem } from "@/types";

export default function ContentPlannerPage() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const saved = localStorage.getItem("cms_content");
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  const filteredItems = filter === "all" ? items : items.filter((i) => i.status === filter);

  const statusColors: Record<string, { bg: string; text: string }> = {
    draft: { bg: "color-mix(in srgb, var(--color-text-secondary) 20%, transparent)", text: "var(--color-text-secondary)" },
    scheduled: { bg: "color-mix(in srgb, var(--color-info) 20%, transparent)", text: "var(--color-info)" },
    published: { bg: "color-mix(in srgb, var(--color-success) 20%, transparent)", text: "var(--color-success)" },
    archived: { bg: "color-mix(in srgb, var(--color-text-tertiary) 20%, transparent)", text: "var(--color-text-tertiary)" },
  };

  return (
    <div>
      <PageHeader
        title="Content Planner"
        description="View and manage all planned content"
        icon="📋"
      >
        <button className="btn-primary">+ New Content</button>
      </PageHeader>

      <div style={{ marginBottom: "24px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {["all", "draft", "scheduled", "published", "archived"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={filter === status ? "btn-primary" : "btn-secondary"}
            style={{ fontSize: "14px", textTransform: "capitalize" }}
          >
            {status}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="card-base"
            style={{ cursor: "pointer", transition: "all 0.2s" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px", flexWrap: "wrap" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: 600, color: "var(--color-text-primary)", margin: 0 }}>
                    {item.title}
                  </h3>
                  <span
                    style={{
                      background: `color-mix(in srgb, ${getContentTypeColor(item.type)} 20%, transparent)`,
                      color: getContentTypeColor(item.type),
                      padding: "4px 12px",
                      borderRadius: "9999px",
                      fontSize: "12px",
                      fontWeight: 500,
                      textTransform: "capitalize",
                    }}
                  >
                    {item.type}
                  </span>
                  <span
                    style={{
                      background: statusColors[item.status]?.bg,
                      color: statusColors[item.status]?.text,
                      padding: "4px 12px",
                      borderRadius: "9999px",
                      fontSize: "12px",
                      fontWeight: 500,
                      textTransform: "capitalize",
                    }}
                  >
                    {item.status}
                  </span>
                </div>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", marginBottom: "12px" }}>
                  {item.description}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    fontSize: "14px",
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

      {filteredItems.length === 0 && (
        <div style={{ textAlign: "center", padding: "48px", color: "var(--color-text-secondary)" }}>
          No content items match this filter
        </div>
      )}
    </div>
  );
}
