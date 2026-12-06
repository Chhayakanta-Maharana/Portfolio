"use client";

import React, { useState } from "react";
import {
  Building2,
  Compass,
  Eye,
  FileText,
  Footprints,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
  Sunset,
  Users,
} from "lucide-react";
import {
  Building,
  PatrolRoute,
  Profile,
  TimeOfDay,
  TownNPC,
} from "@/types/portfolio";

interface TownHUDProps {
  profile: Profile;
  buildings: Building[];
  npcs: TownNPC[];
  stats: {
    buildings_count: number;
    projects_count: number;
    internships_count: number;
  };
  timeOfDay: TimeOfDay;
  followPerson: boolean;
  activePersonInfo: {
    npc: TownNPC;
    route: PatrolRoute;
    status: "walking" | "arrived";
  } | null;
  onChangeTimeOfDay: (t: TimeOfDay) => void;
  onToggleFollowPerson: () => void;
  onResetOverview: () => void;
  onWalkToBuilding: (slug: string) => void;
  onEnterBuildingDirect: (slug: string) => void;
  onTriggerNPC: (slug: string) => void;
}

export default function TownHUD({
  profile,
  buildings,
  npcs,
  stats,
  timeOfDay,
  followPerson,
  activePersonInfo,
  onChangeTimeOfDay,
  onToggleFollowPerson,
  onResetOverview,
  onWalkToBuilding,
  onEnterBuildingDirect,
  onTriggerNPC,
}: TownHUDProps) {
  const [dockTab, setDockTab] = useState<"persons" | "buildings">("persons");
  const [dockCollapsed, setDockCollapsed] = useState(false);

  return (
    <>
      {/* Top Floating Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4">
        {/* Identity Card */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-white/15 bg-slate-950/80 px-4 py-2.5 shadow-2xl backdrop-blur-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 font-jp text-lg font-extrabold text-slate-950 shadow-lg">
            木
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-extrabold tracking-tight text-white sm:text-base">
                {profile.name}
              </h1>
              <span className="hidden rounded-full border border-orange-400/30 bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold text-orange-300 sm:inline-block">
                CGPA {profile.cgpa}
              </span>
            </div>
            <p className="text-[11px] text-slate-300">
              {profile.title} • {stats.buildings_count} Shops •{" "}
              {stats.internships_count} Internships • {stats.projects_count}{" "}
              Projects
            </p>
          </div>
        </div>

        {/* Right Controls & Social Links */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            onClick={onResetOverview}
            title="Reset to Entire Town Overview"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:border-orange-400/60 hover:bg-slate-900"
          >
            <Compass className="h-3.5 w-3.5 text-orange-400" />
            <span className="hidden sm:inline">Full Town View</span>
          </button>

          <button
            onClick={onToggleFollowPerson}
            title="Auto-follow clicked persons as they walk"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition ${
              followPerson
                ? "border-sky-400/50 bg-sky-500/20 text-sky-100"
                : "border-white/15 bg-slate-950/80 text-slate-300"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden md:inline">
              {followPerson ? "Following Person" : "Free Camera"}
            </span>
          </button>

          {/* Time of day switcher */}
          <div className="flex items-center rounded-xl border border-white/15 bg-slate-950/80 p-1 shadow-lg backdrop-blur-md">
            {(
              [
                { id: "day", Icon: Sun, label: "Day" },
                { id: "dusk", Icon: Sunset, label: "Dusk" },
                { id: "night", Icon: Moon, label: "Night" },
              ] as const
            ).map(({ id, Icon, label }) => (
              <button
                key={id}
                onClick={() => onChangeTimeOfDay(id)}
                title={`${label} lighting`}
                className={`rounded-lg p-1.5 transition ${
                  timeOfDay === id
                    ? "bg-orange-500 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          {/* Resume & Socials */}
          <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/80 p-1 shadow-lg backdrop-blur-md">
            <a
              href="/Chhayakanta_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 px-2.5 py-1.5 text-xs font-bold text-slate-950 transition hover:brightness-110"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
            <a
              href={profile.github_url}
              target="_blank"
              rel="noreferrer"
              title="GitHub"
              className="rounded-lg p-1.5 text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noreferrer"
              title="LinkedIn"
              className="rounded-lg p-1.5 text-sky-300 transition hover:bg-white/10 hover:text-sky-200"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              onClick={() => onEnterBuildingDirect("honors-shrine")}
              title="Awards & Contact Scroll"
              className="rounded-lg p-1.5 text-amber-300 transition hover:bg-white/10 hover:text-amber-200"
            >
              <Mail className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Active Person Walking Toast */}
      {activePersonInfo && (
        <div className="pointer-events-auto fixed left-1/2 top-20 z-30 w-[92%] max-w-lg -translate-x-1/2 rounded-2xl border border-orange-400/40 bg-slate-950/90 p-3.5 shadow-2xl backdrop-blur-md">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <div
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white shadow"
                style={{ backgroundColor: activePersonInfo.npc.outfit_color }}
              >
                <Footprints className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-white">
                    {activePersonInfo.npc.name}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      activePersonInfo.status === "arrived"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-orange-500/20 text-orange-300"
                    }`}
                  >
                    {activePersonInfo.status === "arrived"
                      ? "Arrived at Entrance"
                      : activePersonInfo.route.direction_hint}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  &ldquo;{activePersonInfo.route.dialogue}&rdquo;
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                onEnterBuildingDirect(activePersonInfo.route.building_slug)
              }
              className="shrink-0 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 shadow transition hover:brightness-110"
            >
              Enter Shop →
            </button>
          </div>
        </div>
      )}

      {/* Bottom Interactive Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex flex-col items-center p-3 sm:p-4">
        <div className="pointer-events-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-slate-950/85 shadow-2xl backdrop-blur-md">
          {/* Dock Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setDockTab("persons");
                  setDockCollapsed(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold transition ${
                  dockTab === "persons" && !dockCollapsed
                    ? "bg-orange-500 text-slate-950"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                Click Persons ({npcs.length})
              </button>
              <button
                onClick={() => {
                  setDockTab("buildings");
                  setDockCollapsed(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold transition ${
                  dockTab === "buildings" && !dockCollapsed
                    ? "bg-orange-500 text-slate-950"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                Stores & Buildings ({buildings.length})
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-[11px] text-slate-400 md:inline">
                Drag to orbit • Scroll to zoom • Click streets, persons, or
                shop signs
              </span>
              <button
                onClick={() => setDockCollapsed((c) => !c)}
                className="rounded-lg border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:bg-white/10"
              >
                {dockCollapsed ? "Expand" : "Minimize"}
              </button>
            </div>
          </div>

          {/* Dock Items */}
          {!dockCollapsed && (
            <div className="konoha-scroll flex gap-2 overflow-x-auto px-3 py-2.5">
              {dockTab === "persons"
                ? npcs.map((npc) => (
                    <button
                      key={npc.slug}
                      onClick={() => onTriggerNPC(npc.slug)}
                      className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left transition hover:border-orange-400/60 hover:bg-white/10"
                    >
                      <span
                        className="h-3 w-3 rounded-full ring-2 ring-white/20"
                        style={{ backgroundColor: npc.outfit_color }}
                      />
                      <div>
                        <div className="text-xs font-bold text-white">
                          {npc.name}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Click to walk → {npc.patrol_routes.length} routes
                        </div>
                      </div>
                    </button>
                  ))
                : buildings.map((b) => (
                    <button
                      key={b.slug}
                      onClick={() => onWalkToBuilding(b.slug)}
                      className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left transition hover:border-orange-400/60 hover:bg-white/10"
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor: b.accent_color,
                          boxShadow: `0 0 8px ${b.accent_color}`,
                        }}
                      />
                      <div>
                        <div className="text-xs font-bold text-white">
                          {b.name}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {b.experiences.length} intern • {b.projects.length}{" "}
                          projects
                        </div>
                      </div>
                    </button>
                  ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
