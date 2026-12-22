"use client";

import { useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Spinner } from "@/components/ui/Spinner";
import { UI_LABELS } from "@/constants";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="playground">
      <header className="playground-header">
        <div className="playground-header-inner">
          <span className="brand">Z10 UI</span>
          <Button variant="secondary" size="sm">
            View components
          </Button>
        </div>
      </header>

      <main className="playground-main">
        <div className="page-heading">
          <h1>{UI_LABELS.playgroundTitle}</h1>
          <p>{UI_LABELS.playgroundDescription}</p>
        </div>

        <div className="component-grid">
          <Card title="Buttons" description="Variants, sizes, loading, and disabled states">
            <div className="preview-stack">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="ghost">Ghost</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button loading>Saving</Button>
              <Button disabled>Disabled</Button>
            </div>
          </Card>

          <Card title="Inputs" description="Labels, hints, and linked error messages">
            <div className="preview-stack" style={{ alignItems: "flex-start" }}>
              <Input label="Email" type="email" placeholder="you@example.com" hint="Use your work email." />
              <Input label="Password" type="password" error="Password is required." />
            </div>
          </Card>

          <Card title="Spinner" description="Loading indicators with accessible status text">
            <div className="preview-stack">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </div>
          </Card>

          <Card title="Alerts" description="Polite status and alert announcements">
            <div className="preview-stack" style={{ alignItems: "stretch", flexDirection: "column" }}>
              <Alert tone="success" title="Changes saved">
                Your profile is up to date.
              </Alert>
              <Alert tone="warning" title="Review required">
                One field needs your attention.
              </Alert>
              <Alert tone="danger" title="Could not save">
                Please try again.
              </Alert>
              <Alert tone="info" title="New update available">
                Refresh to apply the latest version.
              </Alert>
            </div>
          </Card>

          <Card
            title="Modal"
            description="Keyboard-closeable dialog with focus restoration"
            footer={
              <Button variant="secondary" onClick={() => setModalOpen(true)}>
                Open modal
              </Button>
            }
          >
            <p>Use the footer action to preview the dialog.</p>
          </Card>

          <Card title="Responsive" description="The playground adapts from mobile to desktop">
            <p>320px minimum, 44px touch targets, and no horizontal overflow.</p>
          </Card>
        </div>
      </main>

      <Modal
        open={modalOpen}
        title={UI_LABELS.modalTitle}
        description={UI_LABELS.modalDescription}
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Confirm</Button>
          </>
        }
      >
        <p>Are you sure you want to continue?</p>
      </Modal>
    </div>
  );
}
