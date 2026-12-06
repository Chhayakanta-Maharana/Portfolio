"use client";

import React, { useState } from "react";
import {
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { sendContactMessage } from "@/lib/api";
import { Building, Profile, SkillCategory } from "@/types/portfolio";

interface BuildingInteriorModalProps {
  building: Building;
  allBuildings: Building[];
  profile: Profile;
  skills: SkillCategory[];
  onClose: () => void;
  onNavigateBuilding: (slug: string) => void;
}

const THEME_STYLES: Record<
  string,
  {
    banner: string;
    border: string;
    badge: string;
    glow: string;
    motif: string;
  }
> = {
  warm_ramen: {
    banner: "from-orange-950/95 via-amber-950/90 to-slate-950",
    border: "border-orange-500/40",
    badge: "bg-orange-500/20 text-orange-200 border-orange-400/30",
    glow: "shadow-orange-500/20",
    motif: "暖簾 • Ramen Counter & Production Portals",
  },
  cyber_telemetry: {
    banner: "from-cyan-950/95 via-slate-900/95 to-slate-950",
    border: "border-cyan-500/40",
    badge: "bg-cyan-500/20 text-cyan-200 border-cyan-400/30",
    glow: "shadow-cyan-500/20",
    motif: "暗号通信 • Encrypted Telemetry Command",
  },
  academy_wood: {
    banner: "from-emerald-950/95 via-teal-950/90 to-slate-950",
    border: "border-emerald-500/40",
    badge: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30",
    glow: "shadow-emerald-500/20",
    motif: "学園講堂 • Academic Systems & RAG AI",
  },
  matcha_zen: {
    banner: "from-lime-950/95 via-emerald-950/90 to-slate-950",
    border: "border-lime-500/40",
    badge: "bg-lime-500/20 text-lime-200 border-lime-400/30",
    glow: "shadow-lime-500/20",
    motif: "茶室 • Machine Learning & AI Research",
  },
  artisan_indigo: {
    banner: "from-violet-950/95 via-indigo-950/90 to-slate-950",
    border: "border-violet-500/40",
    badge: "bg-violet-500/20 text-violet-200 border-violet-400/30",
    glow: "shadow-violet-500/20",
    motif: "職人工房 • Open-Source Craft & Media Tools",
  },
  crimson_guild: {
    banner: "from-rose-950/95 via-red-950/90 to-slate-950",
    border: "border-red-500/40",
    badge: "bg-red-500/20 text-red-200 border-red-400/30",
    glow: "shadow-red-500/20",
    motif: "技術武器庫 • Engineering Stack & Architecture",
  },
  gold_shrine: {
    banner: "from-yellow-950/95 via-amber-950/90 to-slate-950",
    border: "border-yellow-500/40",
    badge: "bg-yellow-500/20 text-yellow-200 border-yellow-400/30",
    glow: "shadow-yellow-500/20",
    motif: "栄誉神社 • Awards, Resume & Direct Scroll",
  },
  sunset_guild: {
    banner: "from-pink-950/95 via-fuchsia-950/90 to-slate-950",
    border: "border-pink-500/40",
    badge: "bg-pink-500/20 text-pink-200 border-pink-400/30",
    glow: "shadow-pink-500/20",
    motif: "連携茶館 • Profiles & Open-Source Network",
  },
};

export default function BuildingInteriorModal({
  building,
  allBuildings,
  profile,
  skills,
  onClose,
  onNavigateBuilding,
}: BuildingInteriorModalProps) {
  const theme = THEME_STYLES[building.interior_theme] || THEME_STYLES.warm_ramen;

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const currentIdx = allBuildings.findIndex((b) => b.slug === building.slug);
  const nextBuilding =
    allBuildings.length > 1
      ? allBuildings[(currentIdx + 1) % allBuildings.length]
      : null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);
    try {
      const res = await sendContactMessage({
        ...formState,
        building_context: building.name,
      });
      setSubmitStatus({ type: "success", text: res.message });
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setSubmitStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to send message.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-md">
      <div
        className={`relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border ${theme.border} bg-slate-950/95 shadow-2xl ${theme.glow}`}
      >
        {/* Japanese Interior Header Banner */}
        <div
          className={`relative border-b border-white/10 bg-gradient-to-br ${theme.banner} px-6 py-5 sm:px-8 sm:py-6`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold ${theme.badge}`}
                >
                  <MapPin className="h-3 w-3" />
                  {building.district}
                </span>
                <span className="font-jp text-xs text-amber-200/80">
                  {theme.motif}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-baseline gap-3">
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {building.name}
                </h2>
                <span className="font-jp text-lg font-bold text-amber-300/90">
                  {building.japanese_name}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-300">
                {building.subtitle}
              </p>
            </div>

            <button
              onClick={onClose}
              aria-label="Exit building to town"
              className="rounded-xl border border-white/15 bg-white/10 p-2 text-slate-200 transition hover:bg-white/20 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Shopkeeper / Guide NPC Greeting */}
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
            <div
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-inner"
              style={{ backgroundColor: building.accent_color }}
            >
              {building.npc_name.slice(0, 2).toUpperCase()}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white">{building.npc_name}</span>
                <span className="text-xs text-amber-300/90">
                  • {building.npc_role}
                </span>
              </div>
              <p className="mt-0.5 text-slate-200/95">
                &ldquo;{building.npc_greeting}&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Interior Body */}
        <div className="konoha-scroll flex-1 space-y-7 overflow-y-auto px-6 py-6 sm:px-8">
          <p className="text-sm leading-relaxed text-slate-300">
            {building.description}
          </p>

          {/* Internships / Experiences Section */}
          {building.experiences.length > 0 && (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-orange-400" />
                <h3 className="text-lg font-bold text-white">
                  Internships & Industry Experience
                </h3>
              </div>
              <div className="space-y-4">
                {building.experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition hover:border-orange-400/40"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-lg font-bold text-white">
                          {exp.company}
                        </h4>
                        <p className="text-sm font-semibold text-orange-300">
                          {exp.role}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-slate-200">
                          {exp.period}
                        </span>
                        <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 font-medium text-emerald-300">
                          {exp.location_type}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech_stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-slate-800/90 px-2.5 py-0.5 font-mono-code text-xs text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {exp.links.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {exp.links.map((lnk) => (
                            <a
                              key={lnk.url}
                              href={lnk.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-orange-400/30 bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-200 transition hover:bg-orange-500/25"
                            >
                              {lnk.label}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects Section */}
          {building.projects.length > 0 && (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <FolderGit2 className="h-5 w-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">
                  Projects & Builds Inside This Building
                </h3>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {building.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/75 p-5 transition hover:border-cyan-400/40"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                          {proj.category}
                        </span>
                        {proj.period && (
                          <span className="text-xs text-slate-400">
                            {proj.period}
                          </span>
                        )}
                      </div>
                      <h4 className="mt-2.5 text-base font-bold text-white">
                        {proj.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {proj.summary}
                      </p>
                      {proj.highlights.length > 0 && (
                        <ul className="mt-3 space-y-1 text-xs text-slate-400">
                          {proj.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech_stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-800 px-2 py-0.5 font-mono-code text-[11px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {proj.github_url && (
                          <a
                            href={proj.github_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub Repo
                          </a>
                        )}
                        {proj.live_url && (
                          <a
                            href={proj.live_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:brightness-110"
                          >
                            Live Demo
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Achievements / Education Section */}
          {building.achievements.length > 0 && (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-400" />
                <h3 className="text-lg font-bold text-white">
                  Honors, Education & Milestones
                </h3>
              </div>
              <div className="space-y-3">
                {building.achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="rounded-2xl border border-yellow-500/25 bg-yellow-500/5 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-base font-bold text-white">
                          {ach.title}
                        </h4>
                        <p className="text-xs font-medium text-yellow-200/80">
                          {ach.organization} • {ach.date}
                        </p>
                      </div>
                      <span className="rounded-full border border-yellow-400/40 bg-yellow-500/20 px-3 py-1 text-xs font-bold text-yellow-200">
                        {ach.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-300">
                      {ach.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Hokage Tech Armory: Full Technical Skills Matrix */}
          {building.slug === "hokage-guild" && skills.length > 0 && (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Terminal className="h-5 w-5 text-red-400" />
                <h3 className="text-lg font-bold text-white">
                  Complete Technical Arsenal
                </h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {skills.map((cat) => (
                  <div
                    key={cat.id}
                    className="rounded-2xl border border-white/10 bg-slate-900/75 p-4"
                  >
                    <div className="text-sm font-bold text-white">
                      {cat.name}
                    </div>
                    <div className="font-jp text-xs text-amber-300/80">
                      {cat.japanese_label}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-red-400/20 bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-100"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Shinobi Connect Tea & Guild: Social Links & Profile */}
          {building.slug === "merchant-plaza" && (
            <section className="rounded-2xl border border-pink-500/25 bg-slate-900/80 p-5">
              <div className="flex items-center gap-2 text-lg font-bold text-white">
                <Sparkles className="h-5 w-5 text-pink-400" />
                Connect with {profile.name}
              </div>
              <p className="mt-2 text-sm text-slate-300">{profile.summary}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                >
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4" /> GitHub
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-3 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/20"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {profile.leetcode_url && (
                  <a
                    href={profile.leetcode_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm font-semibold text-amber-200 transition hover:bg-amber-500/20"
                  >
                    <span className="flex items-center gap-2">
                      <Code2 className="h-4 w-4" /> LeetCode
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href="/Chhayakanta_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4" /> Resume PDF
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-pink-400" />
                  {profile.email}
                </span>
                <span>• Phone: {profile.phone}</span>
                <span>• {profile.university} ({profile.cgpa} CGPA)</span>
              </div>
            </section>
          )}

          {/* Honors Shrine: Resume Download + Direct Contact Form wired to Django */}
          {building.slug === "honors-shrine" && (
            <section className="grid gap-5 lg:grid-cols-5">
              <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/75 p-5 lg:col-span-2">
                <h3 className="text-base font-bold text-white">
                  Resume & Quick Info
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  {profile.degree} at {profile.university} ({profile.graduation_period}, CGPA{" "}
                  <strong className="text-amber-300">{profile.cgpa}</strong>).
                </p>
                <div className="space-y-2 text-xs text-slate-300">
                  <div>Email: {profile.email}</div>
                  <div>Phone: {profile.phone}</div>
                  <div>Location: {profile.location}</div>
                </div>
                <a
                  href="/Chhayakanta_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:brightness-110"
                >
                  <FileText className="h-4 w-4" />
                  Open Full Resume PDF
                </a>
              </div>

              <form
                onSubmit={handleSend}
                className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/75 p-5 lg:col-span-3"
              >
                <h3 className="text-base font-bold text-white">
                  Send a Scroll to Chhayakanta (Saved in Django DB)
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    className="rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Your Email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    className="rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject (e.g., Internship / Full-Stack Opportunity)"
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, subject: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Write your message..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                />
                {submitStatus && (
                  <div
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium ${
                      submitStatus.type === "success"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-red-500/15 text-red-300"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{submitStatus.text}</span>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/20 px-4 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/30 disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submitting ? "Sending..." : "Deliver Message"}
                </button>
              </form>
            </section>
          )}
        </div>

        {/* Footer Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-slate-950/90 px-6 py-4 sm:px-8">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/15"
          >
            <Building2 className="h-4 w-4" />
            Step Outside to Town
          </button>

          {nextBuilding && (
            <button
              onClick={() => onNavigateBuilding(nextBuilding.slug)}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-500 hover:text-slate-950"
            >
              Visit Next: {nextBuilding.name}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
