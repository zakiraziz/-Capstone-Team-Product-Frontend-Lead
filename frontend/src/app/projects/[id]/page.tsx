"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Spinner } from "@/components/ui/Spinner";
import { ApiError, api } from "@/lib/api";
import type { Project, Task } from "@/lib/mock-api";

function TaskBoardContent() {
  const params = useParams<{ id: string }>();
  const projectId = params.id;
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function loadBoard() {
    setLoading(true);
    setError("");
    try {
      const [projects, result] = await Promise.all([
        api.getProjects(),
        api.getTasks(projectId),
      ]);
      setProject(projects.find((item) => item.id === projectId) ?? null);
      setTasks(result);
    } catch (loadError) {
      setError(
        loadError instanceof ApiError
          ? loadError.message
          : "Unable to load this task board.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    Promise.all([api.getProjects(), api.getTasks(projectId)])
      .then(([projects, result]) => {
        if (!active) return;
        setProject(projects.find((item) => item.id === projectId) ?? null);
        setTasks(result);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof ApiError
              ? loadError.message
              : "Unable to load this task board.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [projectId]);

  async function createTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    if (!title.trim()) {
      setFormError("Enter a task title.");
      return;
    }

    setSaving(true);
    try {
      await api.createTask(projectId, title.trim(), description.trim());
      setTitle("");
      setDescription("");
      await loadBoard();
    } catch (saveError) {
      setFormError(
        saveError instanceof Error ? saveError.message : "Unable to create task.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="projects-page">
      <header className="projects-header">
        <div>
          <p className="eyebrow"><Link href="/projects">TaskFlow / Projects</Link></p>
          <h1>{project?.name ?? "Task board"}</h1>
        </div>
        <Link className="project-link" href="/projects">Back to projects</Link>
      </header>

      <Card title="Add a task" description="Create a task for this project.">
        <form className="task-form" onSubmit={createTask}>
          <Input
            label="Task title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Prepare project kickoff"
            error={formError && !title.trim() ? formError : undefined}
          />
          <Input
            label="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Add helpful details"
          />
          {formError && title.trim() && <Alert tone="danger" title="Could not create task">{formError}</Alert>}
          <Button type="submit" loading={saving}>Add task</Button>
        </form>
      </Card>

      <section className="task-section" aria-labelledby="task-list-heading">
        <h2 id="task-list-heading">Tasks</h2>
        {loading && (
          <div className="state-panel" role="status" aria-live="polite">
            <Spinner size="lg" label="Loading tasks" />
            <p>Loading tasks...</p>
          </div>
        )}
        {!loading && error && (
          <Alert tone="danger" title="Could not load tasks">
            <p>{error}</p>
            <Button size="sm" variant="secondary" onClick={() => void loadBoard()}>Try again</Button>
          </Alert>
        )}
        {!loading && !error && tasks.length === 0 && (
          <Card title="No tasks yet">
            <p>Add the first task to this project using the form above.</p>
          </Card>
        )}
        {!loading && !error && tasks.length > 0 && (
          <div className="project-grid">
            {tasks.map((task) => (
              <Card
                key={task.id}
                title={task.title}
                description={task.description}
                footer={
                  <div className="task-card-footer">
                    <span className={`status-pill status-${task.status.toLowerCase().replaceAll(" ", "-")}`}>{task.status}</span>
                    <Link className="project-link" href={`/projects/${projectId}/tasks/${task.id}`}>View task</Link>
                  </div>
                }
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function TaskBoardPage() {
  return <RequireAuth><TaskBoardContent /></RequireAuth>;
}
