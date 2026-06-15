export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDateDisplay(dateStr: string): string {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatDateRelative(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days === -1) return "Yesterday";
  if (days > 0) return `In ${days} days`;
  if (days < -1) return `${Math.abs(days)} days ago`;
  return "Overdue";
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

export function formatPercent(num: number, decimals = 1): string {
  return `${num.toFixed(decimals)}%`;
}

export function getContentTypeColor(type: string): string {
  const colors: Record<string, string> = {
    blog: "#60a5fa",
    video: "#ff6e84",
    social: "#4ade80",
    email: "#a3a6ff",
    pdf: "#ffa5d9",
  };
  return colors[type] || "#a3aac4";
}

export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    critical: "#ff6e84",
    high: "#fbbf24",
    medium: "#60a5fa",
    low: "#6d758c",
  };
  return colors[priority] || "#a3aac4";
}

export function getInitials(name: string): string {
  return name.slice(0, 2).toUpperCase();
}
