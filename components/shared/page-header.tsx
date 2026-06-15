import React from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, icon, children }: PageHeaderProps) {
  return (
    <div
      style={{
        marginBottom: "32px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: "16px",
        flexWrap: "wrap",
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
          {icon && <span style={{ fontSize: "30px" }}>{icon}</span>}
          <h1 style={{ fontSize: "30px", fontWeight: "bold", color: "var(--color-text-primary)", margin: 0 }}>
            {title}
          </h1>
        </div>
        {description && <p style={{ color: "var(--color-text-secondary)", margin: 0 }}>{description}</p>}
      </div>
      {children && <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>{children}</div>}
    </div>
  );
}
