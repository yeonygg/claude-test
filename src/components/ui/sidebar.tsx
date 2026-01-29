"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";

interface SidebarProps {
  children: ReactNode;
  defaultCollapsed?: boolean;
  className?: string;
}

function Sidebar({ children, defaultCollapsed = false, className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  return (
    <aside
      className={clsx(
        "flex flex-col border-r border-sidebar-border bg-sidebar-bg transition-[width] duration-200",
        collapsed ? "w-0 overflow-hidden" : "w-60",
        className
      )}
    >
      <div className="flex items-center justify-end p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 text-muted hover:text-foreground transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg
            className={clsx("h-4 w-4 transition-transform", collapsed && "rotate-180")}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">{children}</div>
    </aside>
  );
}

interface SidebarSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

function SidebarSection({ title, children, className }: SidebarSectionProps) {
  return (
    <div className={clsx("px-3 py-2", className)}>
      <h3 className="mb-1 px-2 text-xs font-semibold uppercase text-muted">
        {title}
      </h3>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

interface SidebarItemProps {
  children: ReactNode;
  onClose?: () => void;
  active?: boolean;
  className?: string;
}

function SidebarItem({ children, onClose, active, className }: SidebarItemProps) {
  return (
    <div
      className={clsx(
        "flex items-center justify-between rounded-md px-2 py-1.5 text-sm",
        active
          ? "bg-input text-foreground font-medium"
          : "text-muted hover:bg-input hover:text-foreground",
        className
      )}
    >
      <span className="truncate">{children}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-2 shrink-0 text-muted hover:text-foreground transition-colors"
          aria-label="Remove"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

export { Sidebar, SidebarSection, SidebarItem, type SidebarProps, type SidebarSectionProps, type SidebarItemProps };
