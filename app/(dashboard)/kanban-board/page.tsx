"use client";

import { PageHeader } from "@/components/shared/page-header";
import { formatDateRelative, getPriorityColor, getInitials } from "@/lib/utils";
import { useState, useEffect } from "react";
import type { Task, TaskStatus } from "@/types";
import { kanbanColumns } from "@/lib/mock-data";

export default function KanbanBoardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("cms_kanban");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  const getTasksByColumn = (columnId: TaskStatus) => tasks.filter((t) => t.columnId === columnId);

  return (
    <div>
      <PageHeader title="Kanban Board" description="Manage tasks across workflow stages" icon="📊">
        <button className="btn-primary">+ New Task</button>
      </PageHeader>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
          overflowX: "auto",
        }}
      >
        {kanbanColumns.map((column) => {
          const columnTasks = getTasksByColumn(column.id);
          return (
            <div
              key={column.id}
              style={{
                background: "var(--color-surface-container-high)",
                borderRadius: "8px",
                padding: "16px",
                minWidth: "280px",
                maxHeight: "calc(100vh - 200px)",
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: column.color,
                  }}
                />
                <h2 style={{ fontWeight: 600, color: "var(--color-text-primary)", margin: 0, flex: 1 }}>
                  {column.title}
                </h2>
                <span
                  style={{
                    background: "var(--color-surface-container)",
                    color: "var(--color-text-secondary)",
                    fontSize: "12px",
                    padding: "2px 8px",
                    borderRadius: "9999px",
                  }}
                >
                  {columnTasks.length}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {columnTasks.map((task) => (
                  <div
                    key={task.id}
                    style={{
                      background: "var(--color-surface-container)",
                      borderRadius: "8px",
                      padding: "12px",
                      borderLeft: `4px solid ${getPriorityColor(task.priority)}`,
                    }}
                  >
                    <h3
                      style={{
                        fontWeight: 500,
                        color: "var(--color-text-primary)",
                        fontSize: "14px",
                        margin: "0 0 8px 0",
                      }}
                    >
                      {task.title}
                    </h3>
                    <p
                      style={{
                        color: "var(--color-text-tertiary)",
                        fontSize: "12px",
                        margin: "0 0 12px 0",
                      }}
                    >
                      {task.description}
                    </p>

                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "8px" }}>
                      <span
                        style={{
                          fontSize: "11px",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          background: `color-mix(in srgb, ${getPriorityColor(task.priority)} 20%, transparent)`,
                          color: getPriorityColor(task.priority),
                          fontWeight: 500,
                          textTransform: "uppercase",
                          alignSelf: "flex-start",
                        }}
                      >
                        {task.priority}
                      </span>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                          {formatDateRelative(task.dueDate)}
                        </span>
                        <div
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            background: "color-mix(in srgb, var(--color-primary) 20%, transparent)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: 500,
                            color: "var(--color-primary)",
                          }}
                          title={task.assignee}
                        >
                          {getInitials(task.assignee)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {columnTasks.length === 0 && (
                  <div style={{ textAlign: "center", padding: "32px", fontSize: "14px", color: "var(--color-text-tertiary)" }}>
                    No tasks
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
