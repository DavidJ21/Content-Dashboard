import type { ContentItem, Task, MetricData, ColumnConfig } from "@/types";

export function generateMockContentItems(): ContentItem[] {
  return [
    { id: "c1", title: "Q2 Product Launch Blog Post", description: "Comprehensive guide to our new features", type: "blog", status: "scheduled", scheduledDate: "2026-06-01", author: "David", tags: ["launch", "product"] },
    { id: "c2", title: "Social Media Campaign - Summer", description: "Instagram and TikTok content series", type: "social", status: "draft", scheduledDate: "2026-06-15", author: "Sarah", tags: ["summer", "social"] },
    { id: "c3", title: "Email Newsletter - May Updates", description: "Monthly newsletter with team updates", type: "email", status: "published", scheduledDate: "2026-05-01", author: "Alex", tags: ["newsletter"] },
    { id: "c4", title: "Product Demo Video", description: "3-minute explainer video for new users", type: "video", status: "draft", scheduledDate: "2026-06-10", author: "Emma", tags: ["video", "demo"] },
    { id: "c5", title: "Case Study PDF - Enterprise", description: "Success story from enterprise client", type: "pdf", status: "draft", scheduledDate: "2026-07-01", author: "James", tags: ["case-study"] },
    { id: "c6", title: "Blog: How to Get Started", description: "Beginner's guide for new users", type: "blog", status: "published", scheduledDate: "2026-05-20", author: "David", tags: ["guide", "onboarding"] },
    { id: "c7", title: "Webinar Series - Industry Trends", description: "Monthly webinar on industry trends", type: "video", status: "scheduled", scheduledDate: "2026-06-25", author: "Sarah", tags: ["webinar"] },
    { id: "c8", title: "Twitter Thread - Product Updates", description: "Weekly product update thread", type: "social", status: "published", scheduledDate: "2026-05-18", author: "Alex", tags: ["twitter"] },
    { id: "c9", title: "Partnership Announcement", description: "Email announcing new partnership", type: "email", status: "scheduled", scheduledDate: "2026-06-05", author: "Emma", tags: ["partnership"] },
    { id: "c10", title: "Feature Spotlight Blog", description: "Deep dive into a specific feature", type: "blog", status: "draft", scheduledDate: "2026-07-15", author: "James", tags: ["feature"] },
    { id: "c11", title: "LinkedIn Article - Team Culture", description: "Article about team culture and values", type: "social", status: "scheduled", scheduledDate: "2026-06-20", author: "David", tags: ["linkedin"] },
    { id: "c12", title: "Product Roadmap 2026", description: "PDF with full product roadmap", type: "pdf", status: "scheduled", scheduledDate: "2026-06-08", author: "Sarah", tags: ["roadmap"] },
    { id: "c13", title: "Monthly Newsletter - June", description: "June edition of monthly newsletter", type: "email", status: "draft", scheduledDate: "2026-06-30", author: "Alex", tags: ["newsletter"] },
    { id: "c14", title: "Tutorial Video - Advanced Features", description: "Advanced tutorial for power users", type: "video", status: "draft", scheduledDate: "2026-07-01", author: "Emma", tags: ["tutorial"] },
    { id: "c15", title: "Instagram Carousel - Tips", description: "10-part carousel with useful tips", type: "social", status: "scheduled", scheduledDate: "2026-06-12", author: "James", tags: ["instagram"] },
  ];
}

export function generateMockTasks(): Task[] {
  return [
    { id: "t1", title: "Design hero section mockup", description: "Create visual mockup for landing page", columnId: "backlog", priority: "high", assignee: "Sarah", dueDate: "2026-06-15", tags: ["design"] },
    { id: "t2", title: "Write blog post outline", description: "Create detailed outline for Q2 launch post", columnId: "in-progress", priority: "high", assignee: "David", dueDate: "2026-06-10", tags: ["content"] },
    { id: "t3", title: "Record product demo video", description: "Film and edit 3-minute product demo", columnId: "in-progress", priority: "critical", assignee: "Emma", dueDate: "2026-06-08", tags: ["video"] },
    { id: "t4", title: "Review campaign assets", description: "QA check for social media campaign", columnId: "in-review", priority: "medium", assignee: "Alex", dueDate: "2026-06-06", tags: ["social"] },
    { id: "t5", title: "Schedule email sends", description: "Set up automation for email sequences", columnId: "backlog", priority: "medium", assignee: "James", dueDate: "2026-06-20", tags: ["email"] },
    { id: "t6", title: "Create thumbnail for video", description: "Design YouTube thumbnail", columnId: "in-progress", priority: "high", assignee: "Sarah", dueDate: "2026-06-07", tags: ["design"] },
    { id: "t7", title: "Edit and publish blog post", description: "Final edits and publication", columnId: "in-review", priority: "high", assignee: "David", dueDate: "2026-06-12", tags: ["blog"] },
    { id: "t8", title: "Prepare webinar slides", description: "Create presentation slides", columnId: "backlog", priority: "medium", assignee: "Emma", dueDate: "2026-06-18", tags: ["webinar"] },
    { id: "t9", title: "Coordinate with partners", description: "Sync with partners on announcement", columnId: "in-progress", priority: "critical", assignee: "Alex", dueDate: "2026-06-04", tags: ["partnership"] },
    { id: "t10", title: "Proofread published content", description: "Final proofread of all content", columnId: "published", priority: "low", assignee: "James", dueDate: "2026-05-25", tags: ["review"] },
    { id: "t11", title: "Set up analytics tracking", description: "Configure UTM parameters", columnId: "backlog", priority: "medium", assignee: "Sarah", dueDate: "2026-06-15", tags: ["analytics"] },
    { id: "t12", title: "Create social media graphics", description: "Design graphics for all platforms", columnId: "in-progress", priority: "high", assignee: "David", dueDate: "2026-06-09", tags: ["social"] },
    { id: "t13", title: "Review and approve copy", description: "Management review of all copy", columnId: "in-review", priority: "high", assignee: "Emma", dueDate: "2026-06-06", tags: ["copy"] },
    { id: "t14", title: "Update email templates", description: "Refresh email template designs", columnId: "backlog", priority: "low", assignee: "Alex", dueDate: "2026-06-25", tags: ["email"] },
    { id: "t15", title: "Schedule social posts", description: "Schedule posts for the week", columnId: "in-progress", priority: "medium", assignee: "James", dueDate: "2026-06-05", tags: ["social"] },
    { id: "t16", title: "Launch press release", description: "Final press release distribution", columnId: "published", priority: "high", assignee: "David", dueDate: "2026-05-15", tags: ["pr"] },
    { id: "t17", title: "Audit existing content", description: "Review all published content", columnId: "backlog", priority: "low", assignee: "Sarah", dueDate: "2026-07-01", tags: ["audit"] },
  ];
}

export function generateMockMetrics(): MetricData[] {
  const metrics: MetricData[] = [];
  const startDate = new Date(2026, 3, 5);

  for (let i = 0; i < 30; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);

    metrics.push({
      date: date.toISOString().split("T")[0],
      views: Math.floor(Math.random() * 5000) + 1000,
      clicks: Math.floor(Math.random() * 800) + 200,
      engagement: Math.floor(Math.random() * 15) + 5,
      shares: Math.floor(Math.random() * 200) + 50,
      comments: Math.floor(Math.random() * 100) + 20,
    });
  }

  return metrics;
}

export const kanbanColumns: ColumnConfig[] = [
  { id: "backlog", title: "Backlog", color: "#6d758c" },
  { id: "in-progress", title: "In Progress", color: "#60a5fa" },
  { id: "in-review", title: "In Review", color: "#fbbf24" },
  { id: "published", title: "Published", color: "#4ade80" },
];

export function initializeMockData() {
  if (typeof window === "undefined") return;

  if (!localStorage.getItem("cms_content")) {
    localStorage.setItem("cms_content", JSON.stringify(generateMockContentItems()));
  }
  if (!localStorage.getItem("cms_kanban")) {
    localStorage.setItem("cms_kanban", JSON.stringify(generateMockTasks()));
  }
  if (!localStorage.getItem("cms_metrics")) {
    localStorage.setItem("cms_metrics", JSON.stringify(generateMockMetrics()));
  }
}
