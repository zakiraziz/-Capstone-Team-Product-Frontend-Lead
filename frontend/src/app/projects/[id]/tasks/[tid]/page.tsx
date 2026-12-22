"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { ApiError, api } from "@/lib/api";
import type { Task, TaskStatus } from "@/lib/mock-api";

function TaskDetailContent() {
  const params = useParams<{ id: string; tid: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [status, setStatus] = useState<TaskStatus>("Todo");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    api.getTask(params.tid)
      .then((result) => {
        if (!active) return;
        setTask(result);
        if (result) setStatus(result.status);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof ApiError
              ? loadError.message
              : "Unable to load this task.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [params.tid]);

  async function saveTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setSaveError("");
    setSaved(false);
    try {
      setTask(await api.updateTask(params.tid, status));
      setSaved(true);
    } catch (updateError) {
      setSaveError(
        updateError instanceof Error ? updateError.message : "Unable to update task.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="projects-page">
      <header className="projects-header">
        <div>
          <p className="eyebrow"><Link href={`/projects/${params.id}`}>Task board</Link></p>
          <h1>Task detail</h1>
        </div>
        <Link className="project-link" href={`/projects/${params.id}`}>Back to task board</Link>
      </header>

      {loading && (
        <div className="state-panel" role="status" aria-live="polite">
          <Spinner size="lg" label="Loading task" />
          <p>Loading task...</p>
        </div>
      )}
      {!loading && error && <Alert tone="danger" title="Could not load task">{error}</Alert>}
      {!loading && !error && !task && (
        <Card title="Task not found">
          <p>This task may have been removed or the link may be incorrect.</p>
        </Card>
      )}
      {!loading && !error && task && (
        <Card title={task.title} description={task.description || "No description provided."}>
          <form className="task-form" onSubmit={saveTask}>
            <p><strong>Assignee:</strong> {task.assignee}</p>
            <p><strong>Due date:</strong> {task.dueDate}</p>
            <div className="field">
              <label className="field-label" htmlFor="task-status">Status</label>
              <select
                id="task-status"
                className="input"
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value as TaskStatus);
                  setSaved(false);
                }}
              >
                <option>Todo</option>
                <option>In progress</option>
                <option>Done</option>
              </select>
            </div>
            {saveError && <Alert tone="danger" title="Could not save changes">{saveError}</Alert>}
            {saved && <Alert tone="success" title="Task updated">The task status was saved.</Alert>}
            <Button type="submit" loading={saving}>Save changes</Button>
          </form>
        </Card>
      )}
    </main>
  );
}

export default function TaskDetailPage() {
  return <RequireAuth><TaskDetailContent /></RequireAuth>;
}
