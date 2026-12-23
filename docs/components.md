# Component Inventory

| Component | Type | Props | Used on |
| --- | --- | --- | --- |
| `Button` | Primitive | `variant`, `size`, `loading`, `disabled`, `icon`, native button props | Every screen |
| `Input` | Primitive | `label`, `error`, `hint`, native input props | Login, forms, settings |
| `Card` | Composite | `title`, `description`, `footer`, native div props | Dashboard, detail screens |
| `Spinner` | Feedback | `size`, `label` | Loading states |
| `Alert` | Feedback | `tone`, `title`, `children` | Success, warning, and error states |
| `Modal` | Overlay | `open`, `title`, `description`, `onClose`, `children`, `footer` | Confirmations and dialogs |

Task Board and Task Detail are proposed product screens built from these primitives.
