export type User = {
  id: string;
  email: string;
  name: string;
};

export type ContentStatus = "draft" | "scheduled" | "published" | "archived";
export type ContentType = "blog" | "video" | "social" | "email" | "pdf";

export type ContentItem = {
  id: string;
  title: string;
  description: string;
  type: ContentType;
  status: ContentStatus;
  scheduledDate: string;
  author: string;
  tags: string[];
};

export type TaskPriority = "critical" | "high" | "medium" | "low";
export type TaskStatus = "backlog" | "in-progress" | "in-review" | "published";

export type Task = {
  id: string;
  title: string;
  description: string;
  columnId: TaskStatus;
  priority: TaskPriority;
  assignee: string;
  dueDate: string;
  tags: string[];
};

export type ColumnConfig = {
  id: TaskStatus;
  title: string;
  color: string;
};

export type MetricData = {
  date: string;
  views: number;
  clicks: number;
  engagement: number;
  shares: number;
  comments: number;
};
