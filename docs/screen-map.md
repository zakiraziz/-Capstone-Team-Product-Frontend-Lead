# TaskFlow Screen Map

> Proposed team product: a task and project tracker for small teams. This map is a draft for sign-off until the backend lead confirms the API contract.

## Status

**Draft — awaiting team approval.** As of 2026-12-30, no team chat, LMS thread, or backend-lead contact is available in this workspace, so the draft has not been posted or escalated externally. Mentor/instructor contact is also not provided; escalation remains pending until a contact/channel is supplied. Do not treat this proposal as approved.

| Route | Screen | Purpose | Required data | Auth |
| --- | --- | --- | --- | --- |
| `/login` | Login / Signup | Sign in or create an account | `POST /auth/login`, `POST /auth/register` | No |
| `/` | Component Playground | Validate and document UI primitives | None | No |
| `/projects` | Project List | View and find projects | `GET /projects` | Yes |
| `/projects/:id` | Task Board | View, filter, and create tasks | `GET /projects/:id/tasks`, `POST /projects/:id/tasks` | Yes |
| `/projects/:id/tasks/:tid` | Task Detail | Review and update a task | `GET /tasks/:tid`, `PATCH /tasks/:tid` | Yes |
| `/settings` | Settings | Update profile and preferences | `GET/PATCH /profile` | Yes |

## Authentication (draft — pending backend confirmation)

- **Current playground:** mock-only credentials and a `localStorage` demo session with a 12-hour expiration. This is not suitable for real credentials or production data.
- **Proposed real-session method:** backend-set `HttpOnly; Secure; SameSite=Lax` cookie; frontend requests use `credentials: "include"` and never read or attach a bearer token.
- **Token lifetime / refresh:** unknown; backend must confirm. For cookie sessions, protected routes call `GET /auth/me` on app load; backend is responsible for cookie/session expiration and any refresh policy.
- **Logout:** proposed `POST /auth/logout`, then clear local display state. Backend must invalidate the cookie/session.
- **Gate:** keep `NEXT_PUBLIC_USE_MOCK_API=true` until the backend lead approves endpoint shapes and cookie behavior.

1. Submit login credentials.
2. Backend sets the session cookie; mock mode stores only its demo token.
3. Redirect to `/projects`.
4. Protected routes verify the current user (`/auth/me` for cookie mode).
5. A `401` response clears local mock state and redirects to `/login`.

## User flows

1. Sign in with a mock account.
2. Search projects and open a project's task board.
3. Create a task and open its details.
4. Change task status and save.
5. Sign out.

## Proposed API contract

### Login

`POST /auth/login`

```json
{
  "email": "name@example.com",
  "password": "secret"
}
```

Response:

```json
{
  "token": "string",
  "user": { "id": "string", "name": "string", "email": "string" }
}
```

### Projects

`GET /projects`

Response:

```json
[
  {
    "id": "string",
    "name": "string",
    "description": "string",
    "taskCount": 0,
    "updatedAt": "ISO-8601"
  }
]
```

### Task board and task detail

- `GET /projects/:id/tasks` returns `Task[]`.
- `POST /projects/:id/tasks` accepts `{ "title": "string", "description": "string" }` and returns a `Task`.
- `GET /tasks/:tid` returns a `Task`.
- `PATCH /tasks/:tid` accepts `{ "status": "Todo" | "In progress" | "Done" }` and returns the updated `Task`.
- `POST /auth/logout` invalidates the server session; `GET /auth/me` returns the signed-in user or `401`.

Proposed `Task` shape:

```json
{
  "id": "string",
  "projectId": "string",
  "title": "string",
  "description": "string",
  "status": "Todo",
  "assignee": "string",
  "dueDate": "ISO-8601"
}
```
