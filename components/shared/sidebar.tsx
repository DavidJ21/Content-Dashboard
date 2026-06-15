"use client";

import { useAuth } from "@/context/auth-context";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { href: "/content-planner", label: "Content Planner", icon: "📋" },
  { href: "/kanban-board", label: "Kanban Board", icon: "📊" },
  { href: "/timeline", label: "Timeline", icon: "📅" },
  { href: "/analytics-dashboard", label: "Analytics", icon: "📈" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        height: "100vh",
        width: "256px",
        background: "var(--color-surface-container)",
        borderRight: "1px solid color-mix(in srgb, var(--color-border) 15%, transparent)",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ padding: "24px", borderBottom: "1px solid color-mix(in srgb, var(--color-border) 15%, transparent)" }}>
        <h1 style={{ fontSize: "20px", fontWeight: "bold", color: "var(--color-text-primary)", margin: 0 }}>
          CMS Dashboard
        </h1>
        <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", margin: "4px 0 0 0" }}>
          Team Content Hub
        </p>
      </div>

      <nav style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 16px",
                borderRadius: "8px",
                width: "100%",
                textAlign: "left",
                background: isActive ? "color-mix(in srgb, var(--color-primary) 20%, transparent)" : "transparent",
                color: isActive ? "var(--color-primary)" : "var(--color-text-secondary)",
                border: isActive ? "1px solid color-mix(in srgb, var(--color-primary) 30%, transparent)" : "1px solid transparent",
                cursor: "pointer",
                fontWeight: 500,
                transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: "18px" }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ padding: "16px", borderTop: "1px solid color-mix(in srgb, var(--color-border) 15%, transparent)" }}>
        <div
          style={{
            background: "var(--color-surface-container-high)",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "12px",
          }}
        >
          <p style={{ fontSize: "12px", color: "var(--color-text-tertiary)", margin: 0 }}>Logged in as</p>
          <p
            style={{
              fontSize: "14px",
              fontWeight: 500,
              color: "var(--color-text-primary)",
              margin: "4px 0 0 0",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {user?.email}
          </p>
        </div>

        <button onClick={handleLogout} className="btn-outline" style={{ width: "100%", padding: "8px" }}>
          Sign Out
        </button>
      </div>
    </aside>
  );
}
