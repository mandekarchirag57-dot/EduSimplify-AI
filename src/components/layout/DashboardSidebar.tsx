"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  History,
  Info,
  Settings,
  Cpu,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface DashboardSidebarProps {
  open: boolean;
  onClose: () => void;
}

const SIDEBAR_ITEMS = [
  {
    label: "Overview",
    href: "/dashboard",
    match: (pathname: string, tab: string | null) =>
      pathname === "/dashboard" && (!tab || tab === "overview"),
    icon: LayoutDashboard,
  },
  {
    label: "New Learning Session",
    href: "/workspace",
    match: (pathname: string) => pathname === "/workspace",
    icon: PlusCircle,
  },
  {
    label: "My Learning History",
    href: "/dashboard?tab=history",
    match: (pathname: string, tab: string | null) =>
      pathname === "/dashboard" && tab === "history",
    icon: History,
  },
  {
    label: "About EduSimplify AI",
    href: "/about",
    match: (pathname: string) => pathname === "/about",
    icon: Info,
  },
  {
    label: "Settings",
    href: "/dashboard?tab=settings",
    match: (pathname: string, tab: string | null) =>
      pathname === "/dashboard" && tab === "settings",
    icon: Settings,
  },
];

export function DashboardSidebar({ open, onClose }: DashboardSidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <BrandLogo href="/" compact />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 px-3 py-5" aria-label="Dashboard sidebar">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.match(pathname, tab);
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-2xs ring-1 ring-blue-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? "text-blue-600" : "text-slate-400"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50/80 to-purple-50/80 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-800">
              <Cpu className="h-4 w-4 text-purple-600" />
              <span>Powered by IBM Granite</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              IBM SkillsBuild – AICTE 2026 Course Content Simplification Agent.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
