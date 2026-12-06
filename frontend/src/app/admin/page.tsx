"use client";

import React, { useCallback, useEffect, useState } from "react";
import SkillIcon, { AVAILABLE_ICON_KEYS } from "@/components/SkillIcon";
import {
  adminChangePassword,
  adminCheckSession,
  adminDeleteMessage,
  adminGetMessages,
  adminLogin,
  adminUpdateCMS,
  adminUploadFile,
  getStoredAdminToken,
  setStoredAdminToken,
} from "@/lib/cmsApi";
import { DEFAULT_CMS_CLIENT } from "@/lib/defaultCms";
import { PORTFOLIO_THEMES } from "@/lib/themes";
import {
  AdminMessage,
  CMSExperience,
  CMSHackathon,
  CMSProject,
  CustomSection,
  PillarItem,
  PortfolioCMSData,
  SkillGroup,
} from "@/types/cms";

type AdminTab =
  | "themes"
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "hackathons"
  | "custom"
  | "inbox"
  | "security";

const TABS: { id: AdminTab; label: string }[] = [
  { id: "themes", label: "Themes" },
  { id: "hero", label: "Hero & Images" },
  { id: "about", label: "Spotlight & About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "hackathons", label: "Hackathons" },
  { id: "custom", label: "Extra Sections" },
  { id: "inbox", label: "Messages Inbox" },
  { id: "security", label: "Password & Security" },
];

export default function AdminDashboardPage() {
  const [token, setToken] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // CMS editor state
  const [activeTab, setActiveTab] = useState<AdminTab>("themes");
  const [cms, setCms] = useState<PortfolioCMSData>(DEFAULT_CMS_CLIENT);
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Change password state
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdSaving, setPwdSaving] = useState(false);

  const showToast = (type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4500);
  };

  const loadAdminWorkspace = useCallback(async (activeToken: string) => {
    const [meRes, cmsRes, msgRes] = await Promise.all([
      adminCheckSession(activeToken),
      fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api"}/cms-admin/cms/`,
        {
          headers: { Authorization: `Bearer ${activeToken}` },
          cache: "no-store",
        }
      ).then((r) => {
        if (!r.ok) throw new Error("Failed to load CMS");
        return r.json();
      }),
      adminGetMessages(activeToken),
    ]);
    setAdminEmail(meRes.email);
    setCms({
      ...DEFAULT_CMS_CLIENT,
      ...cmsRes,
      hackathons: Array.isArray(cmsRes.hackathons)
        ? cmsRes.hackathons
        : DEFAULT_CMS_CLIENT.hackathons,
    });
    setMessages(msgRes);
  }, []);

  useEffect(() => {
    const saved = getStoredAdminToken();
    if (!saved) {
      setAuthChecked(true);
      return;
    }
    loadAdminWorkspace(saved)
      .then(() => setToken(saved))
      .catch(() => {
        setStoredAdminToken(null);
        setToken(null);
      })
      .finally(() => setAuthChecked(true));
  }, [loadAdminWorkspace]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await adminLogin(loginEmail.trim(), loginPassword);
      setStoredAdminToken(res.token);
      await loadAdminWorkspace(res.token);
      setToken(res.token);
      setLoginPassword("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setStoredAdminToken(null);
    setToken(null);
    setAdminEmail("");
  };

  const saveCMS = async (updatedData: PortfolioCMSData = cms) => {
    if (!token) return;
    setSaving(true);
    try {
      const saved = await adminUpdateCMS(token, updatedData);
      setCms({
        ...DEFAULT_CMS_CLIENT,
        ...saved,
        hackathons: Array.isArray(saved.hackathons)
          ? saved.hackathons
          : DEFAULT_CMS_CLIENT.hackathons,
      });
      showToast("ok", "Saved to NeonDB! Your live portfolio is updated.");
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (
    file: File | undefined,
    key: string,
    onDone: (url: string) => void
  ) => {
    if (!file || !token) return;
    setUploadingKey(key);
    try {
      const res = await adminUploadFile(token, file);
      onDone(res.url);
      showToast("ok", `Uploaded ${res.filename}. Click "Save Changes" to publish.`);
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploadingKey(null);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (newPwd.length < 6) {
      showToast("err", "New password must be at least 6 characters.");
      return;
    }
    if (newPwd !== confirmPwd) {
      showToast("err", "New password and confirmation do not match.");
      return;
    }
    setPwdSaving(true);
    try {
      const res = await adminChangePassword(token, currentPwd, newPwd);
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
      showToast("ok", res.message);
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Password change failed.");
    } finally {
      setPwdSaving(false);
    }
  };

  if (!authChecked) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#EFEFEF] text-black font-display text-sm uppercase tracking-widest">
        Checking Admin Session...
      </main>
    );
  }

  // =========================================================================
  // LOGIN VIEW (PASSWORD PROTECTED)
  // =========================================================================
  if (!token) {
    return (
      <main className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#D7D7D7] text-black">
        <div className="lg:col-span-5 bg-black text-white p-10 sm:p-14 flex flex-col justify-between">
          <a href="/" className="inline-flex items-center gap-3 w-fit group">
            <svg className="w-10 h-10 text-white" viewBox="0 0 48 48" fill="none">
              <path d="M24 4L41 14V34L24 44L7 34V14L24 4Z" stroke="currentColor" strokeWidth="3.4" />
              <path d="M31 18.5L27.5 15H20L16.5 18.5V29.5L20 33H27.5L31 29.5" stroke="currentColor" strokeWidth="3.8" strokeLinecap="square" />
            </svg>
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 group-hover:text-white">
              ← Back to Portfolio
            </span>
          </a>

          <div className="my-12">
            <div className="inline-block border-2 border-white px-4 py-1 font-display text-[11px] font-bold uppercase tracking-[0.24em] mb-6">
              OWNER PORTAL
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Portfolio Studio &amp; Content Manager
            </h1>
            <p className="text-sm text-neutral-300 mt-4 leading-relaxed max-w-md">
              Restricted to Chhayakanta Maharana. Sign in with your owner credentials to
              switch portfolio themes, update photos, add skills, edit projects, manage
              experience, and view contact inbox messages.
            </p>
          </div>

          <div className="font-display text-[11px] tracking-[0.18em] uppercase text-neutral-500">
            Secured by Django + NeonDB
          </div>
        </div>

        <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12 bg-[#EFEFEF]">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-md bg-white border-4 border-black p-8 sm:p-10 shadow-2xl"
          >
            <div className="inline-block px-6 py-2.5 editorial-frame-title text-sm uppercase text-black mb-8">
              ADMIN LOGIN
            </div>

            <div className="space-y-6">
              <div>
                <label className="block font-display text-[11px] font-bold uppercase tracking-widest mb-2">
                  Admin Email*
                </label>
                <input
                  required
                  type="email"
                  placeholder="ENTER YOUR EMAIL"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-transparent border-b-[3px] border-l-[3px] border-black px-3.5 py-2.5 font-display text-xs font-semibold text-black focus:outline-none focus:bg-neutral-50"
                />
              </div>

              <div>
                <label className="block font-display text-[11px] font-bold uppercase tracking-widest mb-2">
                  Password*
                </label>
                <input
                  required
                  type="password"
                  placeholder="ENTER PASSWORD"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-transparent border-b-[3px] border-l-[3px] border-black px-3.5 py-2.5 font-display text-xs font-semibold text-black focus:outline-none focus:bg-neutral-50"
                />
              </div>

              {loginError && (
                <div className="border-2 border-red-600 bg-red-50 px-3.5 py-2.5 font-display text-xs font-bold text-red-700">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full py-3.5 bg-black text-white font-display text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors disabled:opacity-50"
              >
                {loggingIn ? "SIGNING IN..." : "SIGN IN TO STUDIO"}
              </button>
            </div>
          </form>
        </div>
      </main>
    );
  }

  // =========================================================================
  // AUTHENTICATED ADMIN CMS DASHBOARD
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#EFEFEF] text-black flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-black text-white border-b border-white/15 px-4 sm:px-8 py-4">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <svg className="w-9 h-9 text-white" viewBox="0 0 48 48" fill="none">
              <path d="M24 4L41 14V34L24 44L7 34V14L24 4Z" stroke="currentColor" strokeWidth="3.4" />
              <path d="M31 18.5L27.5 15H20L16.5 18.5V29.5L20 33H27.5L31 29.5" stroke="currentColor" strokeWidth="3.8" strokeLinecap="square" />
            </svg>
            <div>
              <div className="font-display text-sm font-extrabold uppercase tracking-[0.16em]">
                Portfolio Admin Studio
              </div>
              <div className="text-[11px] text-neutral-400">
                Signed in as {adminEmail}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-white/30 font-display text-[11px] font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
            >
              View Live Site ↗
            </a>
            <button
              type="button"
              onClick={() => saveCMS()}
              disabled={saving}
              className="px-5 py-2 bg-white text-black font-display text-[11px] font-extrabold uppercase tracking-[0.16em] hover:bg-neutral-200 transition-colors disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 border border-red-400/50 text-red-300 font-display text-[11px] font-bold uppercase tracking-wider hover:bg-red-500 hover:text-white transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 border-2 px-5 py-3 shadow-2xl font-display text-xs font-bold uppercase tracking-wider ${
            toast.type === "ok"
              ? "bg-black text-white border-white"
              : "bg-red-600 text-white border-black"
          }`}
        >
          {toast.text}
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-8">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3">
          <div className="bg-white border-2 border-black p-3 space-y-1 sticky top-24">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] transition-colors flex items-center justify-between ${
                  activeTab === tab.id
                    ? "bg-black text-white"
                    : "text-black hover:bg-neutral-100"
                }`}
              >
                <span>{tab.label}</span>
                {tab.id === "inbox" && messages.length > 0 && (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-extrabold ${
                      activeTab === "inbox"
                        ? "bg-white text-black"
                        : "bg-black text-white"
                    }`}
                  >
                    {messages.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Active Panel */}
        <section className="lg:col-span-9 space-y-6">
          {/* 1. THEMES TAB */}
          {activeTab === "themes" && (
            <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                  Color Themes (Same Editorial Design)
                </h2>
                <p className="text-xs text-[#4A4A4A] mt-1">
                  Pick a theme below and click &ldquo;Save Changes&rdquo; — your layout stays identical while the palette updates live across the website.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Object.values(PORTFOLIO_THEMES).map((t) => {
                  const selected = cms.theme_id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCms((prev) => ({ ...prev, theme_id: t.id }))}
                      className={`text-left border-2 p-5 transition-all ${
                        selected
                          ? "border-black bg-neutral-100 ring-2 ring-black"
                          : "border-black/20 hover:border-black bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-4">
                        {t.swatches.map((hex, i) => (
                          <span
                            key={i}
                            style={{ backgroundColor: hex }}
                            className="w-8 h-8 border border-black/30"
                          />
                        ))}
                        {selected && (
                          <span className="ml-auto bg-black text-white px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider">
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <div className="font-display text-sm font-extrabold uppercase text-black">
                        {t.name}
                      </div>
                      <p className="text-xs text-[#4A4A4A] mt-1 leading-relaxed">
                        {t.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. HERO & IMAGES TAB */}
          {activeTab === "hero" && (
            <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                Hero, Portrait Image &amp; Social Links
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-4">
                  <div>
                    <label className="block font-display text-[11px] font-bold uppercase tracking-wider mb-1">
                      Logo Letter (1–2 chars)
                    </label>
                    <input
                      type="text"
                      maxLength={2}
                      value={cms.logo_letter}
                      onChange={(e) => setCms({ ...cms, logo_letter: e.target.value })}
                      className="w-full border-2 border-black px-3 py-2 font-display text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-[11px] font-bold uppercase tracking-wider mb-1">
                      Hero Greeting
                    </label>
                    <input
                      type="text"
                      value={cms.hero_greeting}
                      onChange={(e) => setCms({ ...cms, hero_greeting: e.target.value })}
                      className="w-full border-2 border-black px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-[11px] font-bold uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={cms.hero_name}
                      onChange={(e) => setCms({ ...cms, hero_name: e.target.value })}
                      className="w-full border-2 border-black px-3 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-[11px] font-bold uppercase tracking-wider mb-1">
                      Role / Subtitle
                    </label>
                    <input
                      type="text"
                      value={cms.hero_subtitle}
                      onChange={(e) => setCms({ ...cms, hero_subtitle: e.target.value })}
                      className="w-full border-2 border-black px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                {/* Portrait Upload Box */}
                <div className="border-2 border-black p-4 bg-black text-white flex flex-col items-center">
                  <img
                    src={cms.portrait_url}
                    alt="Current Hero Portrait"
                    className="h-56 w-auto object-contain mb-4"
                  />
                  <div className="flex flex-wrap gap-2 justify-center">
                    <label className="cursor-pointer px-4 py-2 bg-white text-black font-display text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-200">
                      {uploadingKey === "portrait" ? "Uploading..." : "Upload New Portrait"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleUpload(e.target.files?.[0], "portrait", (url) =>
                            setCms((prev) => ({ ...prev, portrait_url: url }))
                          )
                        }
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setCms((prev) => ({
                          ...prev,
                          portrait_url: "/images/chhayakanta-portrait.png",
                        }))
                      }
                      className="px-3 py-2 border border-white/40 font-display text-[11px] font-bold uppercase hover:bg-white/10"
                    >
                      Reset Default
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-black/15">
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase tracking-wider mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={cms.email}
                    onChange={(e) => setCms({ ...cms, email: e.target.value })}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase tracking-wider mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={cms.github_url}
                    onChange={(e) => setCms({ ...cms, github_url: e.target.value })}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase tracking-wider mb-1">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={cms.linkedin_url}
                    onChange={(e) => setCms({ ...cms, linkedin_url: e.target.value })}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase tracking-wider mb-1">
                    LeetCode URL
                  </label>
                  <input
                    type="url"
                    value={cms.leetcode_url}
                    onChange={(e) => setCms({ ...cms, leetcode_url: e.target.value })}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-black/15 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-display text-xs font-bold uppercase">Resume PDF</div>
                  <div className="text-xs text-[#4A4A4A]">{cms.resume_url}</div>
                </div>
                <label className="cursor-pointer px-4 py-2 border-2 border-black font-display text-[11px] font-bold uppercase hover:bg-black hover:text-white transition-colors">
                  {uploadingKey === "resume" ? "Uploading PDF..." : "Upload New Resume PDF"}
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) =>
                      handleUpload(e.target.files?.[0], "resume", (url) =>
                        setCms((prev) => ({ ...prev, resume_url: url }))
                      )
                    }
                  />
                </label>
              </div>
            </div>
          )}

          {/* 3. SPOTLIGHT & ABOUT TAB */}
          {activeTab === "about" && (
            <div className="space-y-6">
              <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                  Dark Spotlight Banner &amp; About Section
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-display text-[11px] font-bold uppercase mb-1">
                      Spotlight Heading
                    </label>
                    <input
                      type="text"
                      value={cms.spotlight_title}
                      onChange={(e) => setCms({ ...cms, spotlight_title: e.target.value })}
                      className="w-full border-2 border-black px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-[11px] font-bold uppercase mb-1">
                      Spotlight Button Label
                    </label>
                    <input
                      type="text"
                      value={cms.spotlight_cta}
                      onChange={(e) => setCms({ ...cms, spotlight_cta: e.target.value })}
                      className="w-full border-2 border-black px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase mb-1">
                    Spotlight Summary
                  </label>
                  <textarea
                    rows={3}
                    value={cms.spotlight_body}
                    onChange={(e) => setCms({ ...cms, spotlight_body: e.target.value })}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-black/15">
                  <div>
                    <label className="block font-display text-[11px] font-bold uppercase mb-1">
                      About Title
                    </label>
                    <input
                      type="text"
                      value={cms.about_title}
                      onChange={(e) => setCms({ ...cms, about_title: e.target.value })}
                      className="w-full border-2 border-black px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-display text-[11px] font-bold uppercase mb-1">
                      About Button Label
                    </label>
                    <input
                      type="text"
                      value={cms.about_cta}
                      onChange={(e) => setCms({ ...cms, about_cta: e.target.value })}
                      className="w-full border-2 border-black px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase mb-1">
                    About Me Paragraph
                  </label>
                  <textarea
                    rows={3}
                    value={cms.about_body}
                    onChange={(e) => setCms({ ...cms, about_body: e.target.value })}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Craft Pillars Editor */}
              <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold uppercase">
                    About Craft Pillars ({cms.pillars.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const nextPillar: PillarItem = {
                        id: `pillar-${Date.now()}`,
                        title: "NEW CAPABILITY",
                        description: "Describe what you deliver here.",
                        icon: "maintenance",
                      };
                      setCms((prev) => ({
                        ...prev,
                        pillars: [...prev.pillars, nextPillar],
                      }));
                    }}
                    className="px-4 py-2 bg-black text-white font-display text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-800"
                  >
                    + Add Pillar
                  </button>
                </div>

                <div className="space-y-4">
                  {cms.pillars.map((p, idx) => (
                    <div key={p.id} className="border-2 border-black/20 p-4 space-y-3 bg-neutral-50">
                      <div className="flex flex-wrap gap-3 items-center justify-between">
                        <input
                          type="text"
                          value={p.title}
                          onChange={(e) => {
                            const updated = [...cms.pillars];
                            updated[idx] = { ...p, title: e.target.value };
                            setCms({ ...cms, pillars: updated });
                          }}
                          className="border-2 border-black px-3 py-1.5 font-display text-xs font-bold uppercase"
                        />
                        <div className="flex items-center gap-2">
                          <select
                            value={p.icon}
                            onChange={(e) => {
                              const updated = [...cms.pillars];
                              updated[idx] = {
                                ...p,
                                icon: e.target.value as PillarItem["icon"],
                              };
                              setCms({ ...cms, pillars: updated });
                            }}
                            className="border-2 border-black px-2.5 py-1.5 text-xs bg-white"
                          >
                            <option value="design">Design Icon</option>
                            <option value="development">Development Icon</option>
                            <option value="maintenance">Maintenance Icon</option>
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              setCms({
                                ...cms,
                                pillars: cms.pillars.filter((_, i) => i !== idx),
                              })
                            }
                            className="px-3 py-1.5 border border-red-600 text-red-600 font-display text-[10px] font-bold uppercase hover:bg-red-600 hover:text-white"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <textarea
                        rows={2}
                        value={p.description}
                        onChange={(e) => {
                          const updated = [...cms.pillars];
                          updated[idx] = { ...p, description: e.target.value };
                          setCms({ ...cms, pillars: updated });
                        }}
                        className="w-full border-2 border-black px-3 py-2 text-xs bg-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. SKILLS TAB */}
          {activeTab === "skills" && (
            <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                    Skills Matrix Editor
                  </h2>
                  <p className="text-xs text-[#4A4A4A]">
                    Add new skills, upload custom icons, or create new skill groups.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextGroup: SkillGroup = {
                      id: `group-${Date.now()}`,
                      heading: "NEW SKILL GROUP:",
                      items: [],
                    };
                    setCms({ ...cms, skill_groups: [...cms.skill_groups, nextGroup] });
                  }}
                  className="px-4 py-2 bg-black text-white font-display text-[11px] font-bold uppercase tracking-wider"
                >
                  + Add Skill Group
                </button>
              </div>

              <div className="space-y-6">
                {cms.skill_groups.map((grp, gIdx) => (
                  <div key={grp.id} className="border-2 border-black p-5 bg-neutral-50 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <input
                        type="text"
                        value={grp.heading}
                        onChange={(e) => {
                          const groups = [...cms.skill_groups];
                          groups[gIdx] = { ...grp, heading: e.target.value };
                          setCms({ ...cms, skill_groups: groups });
                        }}
                        className="border-2 border-black px-3 py-1.5 font-display text-xs font-bold uppercase bg-white"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const groups = [...cms.skill_groups];
                            groups[gIdx] = {
                              ...grp,
                              items: [
                                ...grp.items,
                                {
                                  id: `skill-${Date.now()}`,
                                  name: "NEW SKILL",
                                  sublabel: "",
                                  icon_key: "docker",
                                  image_url: "",
                                },
                              ],
                            };
                            setCms({ ...cms, skill_groups: groups });
                          }}
                          className="px-3 py-1.5 bg-black text-white font-display text-[10px] font-bold uppercase"
                        >
                          + Add Skill
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setCms({
                              ...cms,
                              skill_groups: cms.skill_groups.filter((_, i) => i !== gIdx),
                            })
                          }
                          className="px-3 py-1.5 border border-red-600 text-red-600 font-display text-[10px] font-bold uppercase hover:bg-red-600 hover:text-white"
                        >
                          Remove Group
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      {grp.items.map((item, sIdx) => (
                        <div key={item.id} className="border border-black bg-white p-3.5 space-y-2.5">
                          <div className="flex items-center gap-3">
                            <SkillIcon
                              iconKey={item.icon_key}
                              name={item.name}
                              imageUrl={item.image_url}
                            />
                            <div className="flex-1 space-y-1.5">
                              <input
                                type="text"
                                placeholder="Skill Name"
                                value={item.name}
                                onChange={(e) => {
                                  const groups = [...cms.skill_groups];
                                  const items = [...grp.items];
                                  items[sIdx] = { ...item, name: e.target.value };
                                  groups[gIdx] = { ...grp, items };
                                  setCms({ ...cms, skill_groups: groups });
                                }}
                                className="w-full border border-black px-2 py-1 font-display text-xs font-bold uppercase"
                              />
                              <input
                                type="text"
                                placeholder="Sublabel (optional)"
                                value={item.sublabel}
                                onChange={(e) => {
                                  const groups = [...cms.skill_groups];
                                  const items = [...grp.items];
                                  items[sIdx] = { ...item, sublabel: e.target.value };
                                  groups[gIdx] = { ...grp, items };
                                  setCms({ ...cms, skill_groups: groups });
                                }}
                                className="w-full border border-black/30 px-2 py-1 text-[11px]"
                              />
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <select
                              value={item.icon_key}
                              onChange={(e) => {
                                const groups = [...cms.skill_groups];
                                const items = [...grp.items];
                                items[sIdx] = { ...item, icon_key: e.target.value };
                                groups[gIdx] = { ...grp, items };
                                setCms({ ...cms, skill_groups: groups });
                              }}
                              className="border border-black px-2 py-1 text-[11px] bg-white"
                            >
                              {AVAILABLE_ICON_KEYS.map((ic) => (
                                <option key={ic.key} value={ic.key}>
                                  {ic.label}
                                </option>
                              ))}
                            </select>

                            <label className="cursor-pointer text-[10px] font-display font-bold uppercase underline">
                              {uploadingKey === item.id ? "Uploading..." : "Upload Icon"}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleUpload(e.target.files?.[0], item.id, (url) => {
                                    const groups = [...cms.skill_groups];
                                    const items = [...grp.items];
                                    items[sIdx] = { ...item, image_url: url };
                                    groups[gIdx] = { ...grp, items };
                                    setCms((prev) => ({ ...prev, skill_groups: groups }));
                                  })
                                }
                              />
                            </label>

                            <button
                              type="button"
                              onClick={() => {
                                const groups = [...cms.skill_groups];
                                groups[gIdx] = {
                                  ...grp,
                                  items: grp.items.filter((_, i) => i !== sIdx),
                                };
                                setCms({ ...cms, skill_groups: groups });
                              }}
                              className="text-[10px] font-display font-bold uppercase text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. PROJECTS TAB */}
          {activeTab === "projects" && (
            <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                    Projects &amp; Case Studies ({cms.projects.length})
                  </h2>
                  <p className="text-xs text-[#4A4A4A]">
                    Edit existing projects, upload custom cover images, or add brand-new projects.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextProj: CMSProject = {
                      key: `proj-${Date.now()}`,
                      categories: ["fullstack"],
                      eyebrow: "NEW PROJECT",
                      metric: "LIVE",
                      title: "New Project Title",
                      shortDesc: "Short tagline for the project card",
                      hoverTech: "Next.js • Django • PostgreSQL",
                      hoverDesc: "Quick summary shown on card hover.",
                      subtitle: "FEATURED CASE STUDY",
                      summary: "Detailed project overview shown in the case study modal.",
                      highlights: ["Key architectural highlight 1"],
                      tags: ["Next.js", "Django"],
                      githubUrl: "https://github.com/Chhayakanta-Maharana",
                      liveUrl: "",
                      previewType: "reframe",
                      imageUrl: "",
                    };
                    setCms({ ...cms, projects: [nextProj, ...cms.projects] });
                  }}
                  className="px-4 py-2 bg-black text-white font-display text-[11px] font-bold uppercase tracking-wider"
                >
                  + Add Project
                </button>
              </div>

              <div className="space-y-6">
                {cms.projects.map((proj, pIdx) => {
                  const updateProj = (patch: Partial<CMSProject>) => {
                    const next = [...cms.projects];
                    next[pIdx] = { ...proj, ...patch };
                    setCms({ ...cms, projects: next });
                  };
                  return (
                    <div key={proj.key} className="border-2 border-black p-5 bg-neutral-50 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-3">
                        <span className="font-display text-sm font-extrabold uppercase">
                          #{pIdx + 1} — {proj.title}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setCms({
                              ...cms,
                              projects: cms.projects.filter((_, i) => i !== pIdx),
                            })
                          }
                          className="px-3 py-1 border border-red-600 text-red-600 font-display text-[10px] font-bold uppercase hover:bg-red-600 hover:text-white"
                        >
                          Delete Project
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Title
                          </label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) => updateProj({ title: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Eyebrow Label
                          </label>
                          <input
                            type="text"
                            value={proj.eyebrow}
                            onChange={(e) => updateProj({ eyebrow: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Metric Badge
                          </label>
                          <input
                            type="text"
                            value={proj.metric}
                            onChange={(e) => updateProj({ metric: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Short Description (Card)
                          </label>
                          <input
                            type="text"
                            value={proj.shortDesc}
                            onChange={(e) => updateProj({ shortDesc: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Hover Tech Line
                          </label>
                          <input
                            type="text"
                            value={proj.hoverTech}
                            onChange={(e) => updateProj({ hoverTech: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Hover Overlay Text
                          </label>
                          <textarea
                            rows={2}
                            value={proj.hoverDesc}
                            onChange={(e) => updateProj({ hoverDesc: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Modal Case Study Summary
                          </label>
                          <textarea
                            rows={2}
                            value={proj.summary}
                            onChange={(e) => updateProj({ summary: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Highlights (1 per line)
                          </label>
                          <textarea
                            rows={3}
                            value={proj.highlights.join("\n")}
                            onChange={(e) =>
                              updateProj({
                                highlights: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                        <div className="space-y-2.5">
                          <div>
                            <label className="block font-display text-[10px] font-bold uppercase mb-1">
                              Tech Tags (comma separated)
                            </label>
                            <input
                              type="text"
                              value={proj.tags.join(", ")}
                              onChange={(e) =>
                                updateProj({
                                  tags: e.target.value
                                    .split(",")
                                    .map((s) => s.trim())
                                    .filter(Boolean),
                                })
                              }
                              className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                            />
                          </div>
                          <div className="flex flex-wrap items-center gap-4 pt-1">
                            <span className="font-display text-[10px] font-bold uppercase">
                              Filters:
                            </span>
                            {(["fullstack", "aisystems"] as const).map((cat) => (
                              <label key={cat} className="inline-flex items-center gap-1.5 text-xs">
                                <input
                                  type="checkbox"
                                  checked={proj.categories.includes(cat)}
                                  onChange={(e) => {
                                    const nextCats = e.target.checked
                                      ? Array.from(new Set([...proj.categories, cat]))
                                      : proj.categories.filter((c) => c !== cat);
                                    updateProj({ categories: nextCats });
                                  }}
                                />
                                {cat === "fullstack" ? "Full-Stack" : "AI & Systems"}
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            GitHub URL
                          </label>
                          <input
                            type="url"
                            value={proj.githubUrl || ""}
                            onChange={(e) => updateProj({ githubUrl: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="block font-display text-[10px] font-bold uppercase mb-1">
                            Live Demo URL
                          </label>
                          <input
                            type="url"
                            value={proj.liveUrl || ""}
                            onChange={(e) => updateProj({ liveUrl: e.target.value })}
                            className="w-full border border-black px-2.5 py-1.5 text-xs bg-white"
                          />
                        </div>
                      </div>

                      {/* Project Cover Image Upload */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/15">
                        <div className="flex items-center gap-3">
                          {proj.imageUrl ? (
                            <img
                              src={proj.imageUrl}
                              alt={proj.title}
                              className="w-16 h-12 object-cover border border-black"
                            />
                          ) : (
                            <span className="text-[11px] text-[#4A4A4A]">
                              Using default graphic card ({proj.previewType})
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="cursor-pointer px-3 py-1.5 border border-black bg-white font-display text-[10px] font-bold uppercase hover:bg-black hover:text-white">
                            {uploadingKey === proj.key ? "Uploading..." : "Upload Project Image"}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUpload(e.target.files?.[0], proj.key, (url) =>
                                  updateProj({ imageUrl: url })
                                )
                              }
                            />
                          </label>
                          {proj.imageUrl && (
                            <button
                              type="button"
                              onClick={() => updateProj({ imageUrl: "" })}
                              className="px-2.5 py-1.5 border border-black/30 text-[10px] font-display font-bold uppercase"
                            >
                              Clear Image
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Multi-Screenshot Gallery */}
                      <div className="pt-2 border-t border-black/10 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-display text-[10px] font-bold uppercase text-[#4A4A4A]">
                            Gallery Screenshots ({(proj.galleryImages || []).length})
                          </span>
                          <label className="cursor-pointer px-3 py-1 border border-black bg-white font-display text-[10px] font-bold uppercase hover:bg-black hover:text-white">
                            {uploadingKey === `${proj.key}-gal` ? "Uploading..." : "+ Add Gallery Screenshot"}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUpload(e.target.files?.[0], `${proj.key}-gal`, (url) =>
                                  updateProj({
                                    galleryImages: [...(proj.galleryImages || []), url],
                                  })
                                )
                              }
                            />
                          </label>
                        </div>
                        {(proj.galleryImages || []).length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {(proj.galleryImages || []).map((gUrl, gIdx) => (
                              <div key={`${gUrl}-${gIdx}`} className="relative border border-black bg-white p-1">
                                <img
                                  src={gUrl}
                                  alt={`Gallery ${gIdx + 1}`}
                                  className="w-20 h-12 object-cover object-top"
                                />
                                <button
                                  type="button"
                                  aria-label="Remove screenshot"
                                  onClick={() =>
                                    updateProj({
                                      galleryImages: (proj.galleryImages || []).filter(
                                        (_, i) => i !== gIdx
                                      ),
                                    })
                                  }
                                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-600 text-white text-[10px] leading-none font-bold flex items-center justify-center"
                                >
                                  &times;
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6. EXPERIENCE TAB */}
          {activeTab === "experience" && (
            <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                  Work Experience ({cms.experiences.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    const nextExp: CMSExperience = {
                      id: `exp-${Date.now()}`,
                      role: "New Role",
                      period: "2026",
                      company: "Organization Name",
                      description: "Describe your impact and stack here.",
                    };
                    setCms({ ...cms, experiences: [nextExp, ...cms.experiences] });
                  }}
                  className="px-4 py-2 bg-black text-white font-display text-[11px] font-bold uppercase tracking-wider"
                >
                  + Add Experience
                </button>
              </div>

              <div className="space-y-4">
                {cms.experiences.map((exp, idx) => {
                  const updateExp = (patch: Partial<CMSExperience>) => {
                    const next = [...cms.experiences];
                    next[idx] = { ...exp, ...patch };
                    setCms({ ...cms, experiences: next });
                  };
                  return (
                    <div key={exp.id} className="border-2 border-black p-4 bg-neutral-50 space-y-3">
                      <div className="flex flex-wrap gap-3 items-center justify-between">
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => updateExp({ role: e.target.value })}
                          className="flex-1 min-w-[200px] border border-black px-3 py-1.5 text-xs font-bold bg-white"
                        />
                        <input
                          type="text"
                          value={exp.period}
                          onChange={(e) => updateExp({ period: e.target.value })}
                          className="w-48 border border-black px-3 py-1.5 text-xs bg-white"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setCms({
                              ...cms,
                              experiences: cms.experiences.filter((_, i) => i !== idx),
                            })
                          }
                          className="px-3 py-1.5 border border-red-600 text-red-600 font-display text-[10px] font-bold uppercase hover:bg-red-600 hover:text-white"
                        >
                          Delete
                        </button>
                      </div>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExp({ company: e.target.value })}
                        className="w-full border border-black px-3 py-1.5 text-xs bg-white font-semibold"
                      />
                      <textarea
                        rows={2}
                        value={exp.description}
                        onChange={(e) => updateExp({ description: e.target.value })}
                        className="w-full border border-black px-3 py-1.5 text-xs bg-white"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6B. HACKATHONS TAB */}
          {activeTab === "hackathons" && (
            <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                    Hackathons &amp; Competitions ({(cms.hackathons || []).length})
                  </h2>
                  <p className="text-xs text-[#4A4A4A]">
                    Shown in the dedicated Hackathons section below Experience.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextHack: CMSHackathon = {
                      id: `hack-${Date.now()}`,
                      title: "New Hackathon Achievement",
                      event: "Organizer / Hackathon Name",
                      badge: "Winner / Finalist",
                      date: "2026",
                      description: "Describe what you built and achieved.",
                      link_url: "",
                      link_label: "VIEW CERTIFICATE / PROJECT",
                    };
                    setCms({
                      ...cms,
                      hackathons: [nextHack, ...(cms.hackathons || [])],
                    });
                  }}
                  className="px-4 py-2 bg-black text-white font-display text-[11px] font-bold uppercase tracking-wider"
                >
                  + Add Hackathon
                </button>
              </div>

              {(cms.hackathons || []).length === 0 ? (
                <div className="border-2 border-dashed border-black/30 p-8 text-center text-xs text-[#4A4A4A]">
                  No hackathons added yet. Click &ldquo;+ Add Hackathon&rdquo; above.
                </div>
              ) : (
                <div className="space-y-4">
                  {(cms.hackathons || []).map((hack, idx) => {
                    const updateHack = (patch: Partial<CMSHackathon>) => {
                      const next = [...(cms.hackathons || [])];
                      next[idx] = { ...hack, ...patch };
                      setCms({ ...cms, hackathons: next });
                    };
                    return (
                      <div key={hack.id} className="border-2 border-black p-4 bg-neutral-50 space-y-3">
                        <div className="flex flex-wrap gap-3 items-center justify-between">
                          <input
                            type="text"
                            placeholder="Hackathon Title / Rank"
                            value={hack.title}
                            onChange={(e) => updateHack({ title: e.target.value })}
                            className="flex-1 min-w-[200px] border border-black px-3 py-1.5 text-xs font-bold bg-white"
                          />
                          <input
                            type="text"
                            placeholder="Badge (e.g. Top 5 Nationwide)"
                            value={hack.badge}
                            onChange={(e) => updateHack({ badge: e.target.value })}
                            className="w-44 border border-black px-3 py-1.5 text-xs bg-white font-semibold"
                          />
                          <input
                            type="text"
                            placeholder="Date"
                            value={hack.date}
                            onChange={(e) => updateHack({ date: e.target.value })}
                            className="w-40 border border-black px-3 py-1.5 text-xs bg-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setCms({
                                ...cms,
                                hackathons: (cms.hackathons || []).filter((_, i) => i !== idx),
                              })
                            }
                            className="px-3 py-1.5 border border-red-600 text-red-600 font-display text-[10px] font-bold uppercase hover:bg-red-600 hover:text-white"
                          >
                            Delete
                          </button>
                        </div>
                        <input
                          type="text"
                          placeholder="Organizer / Hackathon Event"
                          value={hack.event}
                          onChange={(e) => updateHack({ event: e.target.value })}
                          className="w-full border border-black px-3 py-1.5 text-xs bg-white font-semibold"
                        />
                        <textarea
                          rows={2}
                          placeholder="Description"
                          value={hack.description}
                          onChange={(e) => updateHack({ description: e.target.value })}
                          className="w-full border border-black px-3 py-1.5 text-xs bg-white"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            placeholder="Optional Button Label (e.g. LIVE DEMO)"
                            value={hack.link_label || ""}
                            onChange={(e) => updateHack({ link_label: e.target.value })}
                            className="border border-black px-3 py-1.5 text-xs bg-white"
                          />
                          <input
                            type="url"
                            placeholder="Live Project / Certificate URL (https://...)"
                            value={hack.link_url || ""}
                            onChange={(e) => updateHack({ link_url: e.target.value })}
                            className="border border-black px-3 py-1.5 text-xs bg-white"
                          />
                          <input
                            type="url"
                            placeholder="GitHub Repo URL (https://github.com/...)"
                            value={hack.github_url || ""}
                            onChange={(e) => updateHack({ github_url: e.target.value })}
                            className="border border-black px-3 py-1.5 text-xs bg-white"
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <input
                            type="text"
                            placeholder="Screenshot URL (/images/hackathons/...)"
                            value={hack.image_url || ""}
                            onChange={(e) => updateHack({ image_url: e.target.value })}
                            className="flex-1 min-w-[200px] border border-black px-3 py-1.5 text-xs bg-white"
                          />
                          <label className="cursor-pointer px-3 py-1.5 bg-black text-white font-display text-[10px] font-bold uppercase tracking-wider">
                            {uploadingKey === `hack-${hack.id}` ? "Uploading..." : "Upload Screenshot"}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUpload(e.target.files?.[0], `hack-${hack.id}`, (url) =>
                                  updateHack({ image_url: url })
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 7. EXTRA CUSTOM SECTIONS TAB */}
          {activeTab === "custom" && (
            <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                    Extra Sections (Add Below Any Section)
                  </h2>
                  <p className="text-xs text-[#4A4A4A]">
                    Add Certifications, Hackathons, Publications, or Testimonials below About, Skills, Portfolio, or Experience.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextSec: CustomSection = {
                      id: `sec-${Date.now()}`,
                      placement: "after_about",
                      heading: "CERTIFICATIONS",
                      items: [
                        {
                          id: `item-${Date.now()}`,
                          title: "New Highlight",
                          subtitle: "2026",
                          description: "Add details here.",
                          link_label: "VIEW CERTIFICATE",
                          link_url: "",
                        },
                      ],
                    };
                    setCms({
                      ...cms,
                      custom_sections: [...cms.custom_sections, nextSec],
                    });
                  }}
                  className="px-4 py-2 bg-black text-white font-display text-[11px] font-bold uppercase tracking-wider"
                >
                  + Add New Section
                </button>
              </div>

              {cms.custom_sections.length === 0 ? (
                <div className="border-2 border-dashed border-black/30 p-8 text-center text-xs text-[#4A4A4A]">
                  No extra sections yet. Click &ldquo;+ Add New Section&rdquo; above to insert a custom block below About, Skills, Portfolio, or Experience.
                </div>
              ) : (
                <div className="space-y-6">
                  {cms.custom_sections.map((sec, sIdx) => (
                    <div key={sec.id} className="border-2 border-black p-5 bg-neutral-50 space-y-4">
                      <div className="flex flex-wrap items-center gap-3 justify-between">
                        <input
                          type="text"
                          value={sec.heading}
                          onChange={(e) => {
                            const next = [...cms.custom_sections];
                            next[sIdx] = { ...sec, heading: e.target.value };
                            setCms({ ...cms, custom_sections: next });
                          }}
                          className="border-2 border-black px-3 py-1.5 font-display text-xs font-bold uppercase bg-white"
                        />
                        <select
                          value={sec.placement}
                          onChange={(e) => {
                            const next = [...cms.custom_sections];
                            next[sIdx] = {
                              ...sec,
                              placement: e.target.value as CustomSection["placement"],
                            };
                            setCms({ ...cms, custom_sections: next });
                          }}
                          className="border-2 border-black px-3 py-1.5 text-xs bg-white"
                        >
                          <option value="after_about">Below About Me</option>
                          <option value="after_skills">Below Skills</option>
                          <option value="after_portfolio">Below Portfolio</option>
                          <option value="after_experience">Below Experience</option>
                          <option value="after_hackathons">Below Hackathons</option>
                        </select>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...cms.custom_sections];
                              next[sIdx] = {
                                ...sec,
                                items: [
                                  ...sec.items,
                                  {
                                    id: `item-${Date.now()}`,
                                    title: "New Item",
                                    subtitle: "",
                                    description: "",
                                    link_label: "OPEN LINK",
                                    link_url: "",
                                  },
                                ],
                              };
                              setCms({ ...cms, custom_sections: next });
                            }}
                            className="px-3 py-1.5 bg-black text-white font-display text-[10px] font-bold uppercase"
                          >
                            + Add Card
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setCms({
                                ...cms,
                                custom_sections: cms.custom_sections.filter(
                                  (_, i) => i !== sIdx
                                ),
                              })
                            }
                            className="px-3 py-1.5 border border-red-600 text-red-600 font-display text-[10px] font-bold uppercase hover:bg-red-600 hover:text-white"
                          >
                            Delete Section
                          </button>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {sec.items.map((item, iIdx) => (
                          <div key={item.id} className="border border-black bg-white p-3.5 space-y-2">
                            <div className="flex flex-wrap gap-2">
                              <input
                                type="text"
                                placeholder="Card Title"
                                value={item.title}
                                onChange={(e) => {
                                  const next = [...cms.custom_sections];
                                  const items = [...sec.items];
                                  items[iIdx] = { ...item, title: e.target.value };
                                  next[sIdx] = { ...sec, items };
                                  setCms({ ...cms, custom_sections: next });
                                }}
                                className="flex-1 border border-black px-2.5 py-1 text-xs font-bold"
                              />
                              <input
                                type="text"
                                placeholder="Subtitle / Date"
                                value={item.subtitle}
                                onChange={(e) => {
                                  const next = [...cms.custom_sections];
                                  const items = [...sec.items];
                                  items[iIdx] = { ...item, subtitle: e.target.value };
                                  next[sIdx] = { ...sec, items };
                                  setCms({ ...cms, custom_sections: next });
                                }}
                                className="w-40 border border-black px-2.5 py-1 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const next = [...cms.custom_sections];
                                  next[sIdx] = {
                                    ...sec,
                                    items: sec.items.filter((_, k) => k !== iIdx),
                                  };
                                  setCms({ ...cms, custom_sections: next });
                                }}
                                className="text-[10px] font-display font-bold uppercase text-red-600 px-2"
                              >
                                Remove
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              placeholder="Description"
                              value={item.description}
                              onChange={(e) => {
                                const next = [...cms.custom_sections];
                                const items = [...sec.items];
                                items[iIdx] = { ...item, description: e.target.value };
                                next[sIdx] = { ...sec, items };
                                setCms({ ...cms, custom_sections: next });
                              }}
                              className="w-full border border-black px-2.5 py-1 text-xs"
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                placeholder="Button Label (optional)"
                                value={item.link_label || ""}
                                onChange={(e) => {
                                  const next = [...cms.custom_sections];
                                  const items = [...sec.items];
                                  items[iIdx] = { ...item, link_label: e.target.value };
                                  next[sIdx] = { ...sec, items };
                                  setCms({ ...cms, custom_sections: next });
                                }}
                                className="border border-black px-2.5 py-1 text-xs"
                              />
                              <input
                                type="url"
                                placeholder="Link URL (optional)"
                                value={item.link_url || ""}
                                onChange={(e) => {
                                  const next = [...cms.custom_sections];
                                  const items = [...sec.items];
                                  items[iIdx] = { ...item, link_url: e.target.value };
                                  next[sIdx] = { ...sec, items };
                                  setCms({ ...cms, custom_sections: next });
                                }}
                                className="border border-black px-2.5 py-1 text-xs"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 8. MESSAGES INBOX & CONTACT TEXT */}
          {activeTab === "inbox" && (
            <div className="space-y-6">
              <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-xl font-extrabold uppercase tracking-wider">
                  Contact Section Text
                </h2>
                <input
                  type="text"
                  value={cms.contact_title}
                  onChange={(e) => setCms({ ...cms, contact_title: e.target.value })}
                  className="w-full border-2 border-black px-3 py-2 text-sm font-bold"
                />
                <textarea
                  rows={2}
                  value={cms.contact_intro}
                  onChange={(e) => setCms({ ...cms, contact_intro: e.target.value })}
                  className="w-full border-2 border-black px-3 py-2 text-sm"
                />
              </div>

              <div className="bg-white border-2 border-black p-6 sm:p-8 space-y-4">
                <h3 className="font-display text-lg font-extrabold uppercase">
                  Contact Messages Inbox ({messages.length})
                </h3>
                {messages.length === 0 ? (
                  <p className="text-xs text-[#4A4A4A]">
                    No visitor messages yet. Submissions from your Contact Form will appear here and in your Gmail inbox.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {messages.map((m) => (
                      <div key={m.id} className="border-2 border-black/20 p-4 bg-neutral-50">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <span className="font-display text-sm font-extrabold text-black">
                              {m.name}
                            </span>{" "}
                            <span className="text-xs text-[#4A4A4A]">({m.email})</span>
                            {m.subject && (
                              <div className="font-display text-[11px] font-bold uppercase text-black/80 mt-0.5">
                                {m.subject}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[11px] text-[#4A4A4A]">
                              {new Date(m.created_at).toLocaleString()}
                            </span>
                            <button
                              type="button"
                              onClick={async () => {
                                if (!token) return;
                                await adminDeleteMessage(token, m.id);
                                setMessages((prev) => prev.filter((x) => x.id !== m.id));
                                showToast("ok", "Message deleted.");
                              }}
                              className="text-[10px] font-display font-bold uppercase text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-[#333333] mt-2 leading-relaxed whitespace-pre-wrap">
                          {m.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 9. SECURITY / CHANGE PASSWORD */}
          {activeTab === "security" && (
            <div className="bg-white border-2 border-black p-6 sm:p-8 max-w-lg">
              <h2 className="font-display text-xl font-extrabold uppercase tracking-wider mb-2">
                Change Admin Password
              </h2>
              <p className="text-xs text-[#4A4A4A] mb-6">
                Update the password for <strong>{adminEmail}</strong> stored in NeonDB.
              </p>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase mb-1">
                    Current Password*
                  </label>
                  <input
                    required
                    type="password"
                    value={currentPwd}
                    onChange={(e) => setCurrentPwd(e.target.value)}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase mb-1">
                    New Password* (min 6 chars)
                  </label>
                  <input
                    required
                    type="password"
                    value={newPwd}
                    onChange={(e) => setNewPwd(e.target.value)}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase mb-1">
                    Confirm New Password*
                  </label>
                  <input
                    required
                    type="password"
                    value={confirmPwd}
                    onChange={(e) => setConfirmPwd(e.target.value)}
                    className="w-full border-2 border-black px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={pwdSaving}
                  className="px-6 py-2.5 bg-black text-white font-display text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 disabled:opacity-50"
                >
                  {pwdSaving ? "Updating..." : "Update Password"}
                </button>
              </form>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
