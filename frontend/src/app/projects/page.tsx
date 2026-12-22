"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Spinner } from "@/components/ui/Spinner";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { getAuthUser } from "@/lib/auth";
import { api, ApiError } from "@/lib/api";
import type { Project } from "@/lib/mock-api";

function ProjectsContent() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const [query, setQuery] = useState("");
  const user = getAuthUser();

  async function loadProjects() {
    setLoading(true);
    setError("");
    try {
      setProjects(await api.getProjects());
    } catch (loadError) {
      setError(
        loadError instanceof ApiError
          ? loadError.message
          : "Unable to load projects.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    api.getProjects()
      .then((result) => {
        if (active) setProjects(result);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof ApiError
              ? loadError.message
              : "Unable to load projects.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  async function signOut() {
    setLogoutError("");
    try {
      await api.logout();
      router.replace("/login");
    } catch {
      setLogoutError(
        "Your local session was cleared, but the server could not confirm sign-out. Please try again.",
      );
    }
  }

  return (
    <main className="projects-page">
      <header className="projects-header">
        <div>
          <p className="eyebrow">TaskFlow</p>
          <h1>Projects</h1>
        </div>
        <div className="projects-user">
          {user && <span>{user.name}</span>}
          <Button variant="secondary" size="sm" onClick={signOut}>
            Sign out
          </Button>
        </div>
      </header>

      {logoutError && (
        <Alert tone="danger" title="Sign-out needs attention">
          {logoutError}
        </Alert>
      )}

      <div className="projects-toolbar">
        <Input
          label="Search projects"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name"
        />
        <Button>Create project</Button>
      </div>

      {loading && (
        <div className="state-panel" role="status" aria-live="polite">
          <Spinner size="lg" label="Loading projects" />
          <p>Loading projects...</p>
        </div>
      )}

      {!loading && error && (
        <Alert tone="danger" title="Could not load projects">
          <p>{error}</p>
          <Button size="sm" variant="secondary" onClick={() => void loadProjects()}>
            Try again
          </Button>
        </Alert>
      )}

      {!loading && !error && filteredProjects.length === 0 && (
        <Card title={query ? "No matching projects" : "No projects yet"}>
          <p>
            {query
              ? "Try a different search term."
              : "Create your first project to start adding tasks."}
          </p>
        </Card>
      )}

      {!loading && !error && filteredProjects.length > 0 && (
        <div className="project-grid" aria-label="Project list">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              title={project.name}
              description={project.description}
              footer={
                <div className="project-footer">
                  <div className="project-meta">
                    <span>{project.taskCount} tasks</span>
                    <span>Updated {project.updatedAt}</span>
                  </div>
                  <a className="project-link" href={`/projects/${project.id}`}>
                    Open task board
                  </a>
                </div>
              }
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ProjectsPage() {
  return (
    <RequireAuth>
      <ProjectsContent />
    </RequireAuth>
  );
}
