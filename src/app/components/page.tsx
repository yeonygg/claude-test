"use client";

import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Chip,
  DataTable,
  IconButton,
  SearchInput,
  Select,
  Sidebar,
  SidebarSection,
  SidebarItem,
  Tabs,
  Toggle,
} from "@/components/ui";
import type { Column } from "@/components/ui";

const sampleColumns: Column<Record<string, unknown>>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "tier", header: "Tier", sortable: true },
  { key: "scale", header: "Scale" },
];

const sampleData = [
  { name: "BTC/USD", tier: "T1", scale: "HIGH" },
  { name: "ETH/USD", tier: "T1", scale: "HIGH" },
  { name: "SOL/USD", tier: "T2", scale: "MED" },
];

export default function ComponentsDemo() {
  const [tab, setTab] = useState("overview");
  const [selectValue, setSelectValue] = useState("");
  const [toggle1, setToggle1] = useState(true);
  const [toggle2, setToggle2] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar demo */}
      <Sidebar>
        <SidebarSection title="Watchlists">
          <SidebarItem active>Favorites</SidebarItem>
          <SidebarItem onClose={() => {}}>DeFi Tokens</SidebarItem>
          <SidebarItem onClose={() => {}}>Layer 2</SidebarItem>
        </SidebarSection>
      </Sidebar>

      {/* Main content */}
      <main className="flex-1 p-8 space-y-10">
        <h1 className="text-2xl font-bold text-foreground">Component Library</h1>

        {/* Buttons */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Button</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button>Primary</Button>
            <Button size="lg">Large</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
            <Button
              icon={
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              }
            >
              With Icon
            </Button>
            <Button fullWidth variant="outline">Full Width</Button>
          </div>
        </section>

        {/* Tabs */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Tabs</h2>
          <Tabs
            tabs={[
              { value: "overview", label: "Overview" },
              { value: "charts", label: "Charts" },
              { value: "signals", label: "Signals" },
            ]}
            value={tab}
            onChange={setTab}
          />
          <p className="text-sm text-muted">Active tab: {tab}</p>
        </section>

        {/* Chips */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Chip</h2>
          <div className="flex flex-wrap gap-2">
            <Chip>Primary</Chip>
            <Chip variant="blue">Blue</Chip>
            <Chip variant="red">Red</Chip>
            <Chip variant="neutral">Neutral</Chip>
            <Chip onClose={() => {}}>Closeable</Chip>
            <Chip trend={{ value: "+28%", direction: "up" }}>BTC</Chip>
            <Chip variant="red" trend={{ value: "-34%", direction: "down" }}>ETH</Chip>
          </div>
        </section>

        {/* Select */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Select</h2>
          <div className="max-w-xs">
            <Select
              label="Market"
              placeholder="Choose a market..."
              options={[
                { value: "spot", label: "Spot" },
                { value: "futures", label: "Futures" },
                { value: "options", label: "Options" },
              ]}
              value={selectValue}
              onChange={setSelectValue}
              icon={
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              }
            />
          </div>
        </section>

        {/* Search Input */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Search Input</h2>
          <div className="max-w-md">
            <SearchInput placeholder="Search tokens..." />
          </div>
          <div className="max-w-md">
            <SearchInput
              placeholder="Add filter..."
              chips={
                <>
                  <Chip variant="neutral" onClose={() => {}}>BTC</Chip>
                  <Chip variant="neutral" onClose={() => {}}>ETH</Chip>
                </>
              }
            />
          </div>
        </section>

        {/* Avatar */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Avatar</h2>
          <div className="flex items-center gap-3">
            <Avatar initials="JD" size="sm" />
            <Avatar initials="AB" />
            <Avatar initials="VL" />
          </div>
        </section>

        {/* Badge */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Badge</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="tier">T1</Badge>
            <Badge variant="tier">T2</Badge>
            <Badge variant="scale">HIGH</Badge>
            <Badge variant="scale">MED</Badge>
            <Badge variant="trend-up">+12.5%</Badge>
            <Badge variant="trend-down">-8.3%</Badge>
          </div>
        </section>

        {/* Toggle */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Toggle</h2>
          <div className="flex flex-col gap-3">
            <Toggle checked={toggle1} onChange={setToggle1} label="Notifications" />
            <Toggle checked={toggle2} onChange={setToggle2} label="Dark mode" />
          </div>
        </section>

        {/* Icon Buttons */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Icon Button</h2>
          <div className="flex items-center gap-2">
            <IconButton
              label="Sort"
              icon={
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                </svg>
              }
            />
            <IconButton
              label="Filter"
              active
              icon={
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              }
            />
            <IconButton
              label="Download"
              icon={
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              }
            />
          </div>
        </section>

        {/* Data Table */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Data Table</h2>
          <DataTable
            columns={sampleColumns}
            data={sampleData}
            getRowKey={(row) => row.name as string}
            expandable
            renderExpanded={(row) => (
              <p className="text-sm text-muted">Details for {row.name as string}</p>
            )}
          />
        </section>
      </main>
    </div>
  );
}
