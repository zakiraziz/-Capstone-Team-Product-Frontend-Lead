import type { HTMLAttributes, ReactNode } from "react";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "success" | "warning" | "danger" | "info";
  title: string;
  children?: ReactNode;
}

export function Alert({
  tone = "info",
  title,
  children,
  className = "",
  ...props
}: AlertProps) {
  return (
    <div
      className={`alert alert-${tone} ${className}`}
      role={tone === "danger" ? "alert" : "status"}
      aria-live="polite"
      {...props}
    >
      <span className="alert-dot" aria-hidden="true" />
      <div>
        <p className="alert-title">{title}</p>
        {children && <div className="alert-content">{children}</div>}
      </div>
    </div>
  );
}
