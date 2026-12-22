import type { AuthUser } from "@/lib/auth";

export interface LoginResponse {
  token?: string;
  user: AuthUser;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  taskCount: number;
  updatedAt: string;
}

export type TaskStatus = "Todo" | "In progress" | "Done";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignee: string;
  dueDate: string;
}

const mockTasks: Task[] = [
  {
    id: "wireframes",
    projectId: "website-redesign",
    title: "Review homepage wireframes",
    description: "Collect feedback on the proposed homepage layout.",
    status: "In progress",
    assignee: "Avery",
    dueDate: "2027-01-08",
  },
  {
    id: "design-tokens",
    projectId: "website-redesign",
    title: "Document design tokens",
    description: "Publish the color, spacing, and typography decisions.",
    status: "Todo",
    assignee: "Jordan",
    dueDate: "2027-01-12",
  },
  {
    id: "release-plan",
    projectId: "mobile-app",
    title: "Draft release plan",
    description: "Outline milestones for the first mobile release.",
    status: "Done",
    assignee: "Taylor",
    dueDate: "2027-01-05",
  },
];

const delay = (milliseconds: number) =>
  new Promise((resolve) => window.setTimeout(resolve, milliseconds));

export async function mockLogin(email: string): Promise<LoginResponse> {
  await delay(700);

  if (!email.trim()) throw new Error("Email is required.");

  return {
    token: "mock-taskflow-token",
    user: {
      id: "user-1",
      name: email.split("@")[0] || "Team member",
      email,
    },
  };
}

export async function mockGetProjects(): Promise<Project[]> {
  await delay(900);
  return [
    {
      id: "website-redesign",
      name: "Website redesign",
      description: "Refresh the marketing site and component system.",
      taskCount: 12,
      updatedAt: "2026-12-28",
    },
    {
      id: "mobile-app",
      name: "Mobile app",
      description: "Plan the first release for iOS and Android.",
      taskCount: 8,
      updatedAt: "2026-12-27",
    },
  ];
}

export async function mockGetTasks(projectId: string): Promise<Task[]> {
  await delay(500);
  return mockTasks.filter((task) => task.projectId === projectId);
}

export async function mockGetTask(taskId: string): Promise<Task | null> {
  await delay(400);
  return mockTasks.find((task) => task.id === taskId) ?? null;
}

export async function mockCreateTask(
  projectId: string,
  title: string,
  description: string,
): Promise<Task> {
  await delay(450);
  const task: Task = {
    id: `task-${Date.now()}`,
    projectId,
    title,
    description,
    status: "Todo",
    assignee: "You",
    dueDate: "Not set",
  };
  mockTasks.unshift(task);
  return task;
}

export async function mockUpdateTask(
  taskId: string,
  status: TaskStatus,
): Promise<Task> {
  await delay(400);
  const task = mockTasks.find((item) => item.id === taskId);
  if (!task) throw new Error("Task not found.");
  task.status = status;
  return task;
}
