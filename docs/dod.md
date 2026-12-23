# Definition of Done

| Requirement | Status | Evidence / next action |
| --- | --- | --- |
| UI is live, responsive, and accessible | In progress | [Production preview](https://frontend-murex-nu-suxn1js72t.vercel.app/). Deployment is live; responsive verification, axe report, Lighthouse results, and viewport screenshots remain pending. |
| Used by at least 3 testers | Pending | Recruit 3 testers; they can start with the mock flow. Record names, dates, tasks, and feedback in `docs/feedback.md`. No tester usage is claimed yet. |
| Reviewed by a sibling | Pending | Arrange a peer review and record the reviewer and responses in `docs/review.md`. |
| Team-approved screen map and API contract | Blocked | Draft only; no team channel or backend contact is available in this workspace as of 2026-12-30. External escalation has not been sent because mentor/instructor contact details are unavailable. |
| Auth hardened with an HttpOnly cookie | Blocked | Backend must confirm and implement the cookie/session contract. The mock phase uses an expiring `localStorage` demo session only. `src/lib/api.ts` contains a migration TODO; do not use real credentials or data. |

## Team sign-off

- Product choice: TaskFlow is only a working example based on the provided playbook; team approval is pending.
- Screen map: proposed in `docs/screen-map.md`; team approval is pending.
- API contract: proposed endpoints and shapes are documented in `docs/screen-map.md`; backend confirmation is pending.
- Deployment: a Vercel production preview is available at https://frontend-murex-nu-suxn1js72t.vercel.app/. The current app uses mock data; production API integration is pending.
