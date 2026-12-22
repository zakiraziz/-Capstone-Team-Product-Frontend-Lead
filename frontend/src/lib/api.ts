import {
  clearAuthSession,
  getAuthToken,
  getAuthUser,
  type AuthUser,
} from "@/lib/auth";
import {
  mockCreateTask,
  mockGetTask,
  mockGetProjects,
  mockGetTasks,
  mockLogin,
  mockUpdateTask,
  type LoginResponse,
  type Project,
  type Task,
  type TaskStatus,
} from "@/lib/mock-api";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const useMockApi =
  process.env.NEXT_PUBLIC_USE_MOCK_API !== "false";
export const isMockApi = useMockApi;

// TODO: Keep this on mocks until the backend confirms the cookie and API contracts.
async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");

  if (options.body) headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}${path}`,
      { ...options, headers, credentials: "include" },
    );
  } catch {
    throw new ApiError("Unable to reach the server. Check your connection.", 0);
  }

  if (response.status === 401) {
    clearAuthSession();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("taskflow:unauthorized"));
    }
  }

  if (!response.ok) {
    let message = `Request failed (${response.status}).`;
    try {
      const body = (await response.json()) as { message?: string };
      if (body.message) message = body.message;
    } catch {
      // Keep the status-based fallback message.
    }
    throw new ApiError(message, response.status);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export const api = {
  async login(email: string, password: string): Promise<LoginResponse> {
    if (useMockApi) return mockLogin(email);
    return request<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  async register(email: string, password: string): Promise<LoginResponse> {
    if (useMockApi) return mockLogin(email);
    return request<LoginResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  async getProjects(): Promise<Project[]> {
    if (useMockApi) return mockGetProjects();
    return request<Project[]>("/projects");
  },

  async getCurrentUser(): Promise<AuthUser | null> {
    if (useMockApi) {
      return getAuthToken() ? getAuthUser() : null;
    }
    try {
      return await request<AuthUser>("/auth/me");
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return null;
      throw error;
    }
  },

  async logout(): Promise<void> {
    try {
      if (!useMockApi) {
        await request<void>("/auth/logout", { method: "POST" });
      }
    } finally {
      clearAuthSession();
    }
  },

  async getTasks(projectId: string): Promise<Task[]> {
    if (useMockApi) return mockGetTasks(projectId);
    return request<Task[]>(`/projects/${encodeURIComponent(projectId)}/tasks`);
  },

  async createTask(
    projectId: string,
    title: string,
    description: string,
  ): Promise<Task> {
    if (useMockApi) return mockCreateTask(projectId, title, description);
    return request<Task>(
      `/projects/${encodeURIComponent(projectId)}/tasks`,
      { method: "POST", body: JSON.stringify({ title, description }) },
    );
  },

  async getTask(taskId: string): Promise<Task | null> {
    if (useMockApi) return mockGetTask(taskId);
    return request<Task>(`/tasks/${encodeURIComponent(taskId)}`);
  },

  async updateTask(taskId: string, status: TaskStatus): Promise<Task> {
    if (useMockApi) return mockUpdateTask(taskId, status);
    return request<Task>(`/tasks/${encodeURIComponent(taskId)}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  },
};
