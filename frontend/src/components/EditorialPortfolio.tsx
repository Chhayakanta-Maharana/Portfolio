"use client";

import React, { useEffect, useState } from "react";
import SkillIcon from "@/components/SkillIcon";
import { sendContactMessage } from "@/lib/api";
import { fetchPublicCMS } from "@/lib/cmsApi";
import { DEFAULT_CMS_CLIENT } from "@/lib/defaultCms";
import { getTheme } from "@/lib/themes";
import { CMSProject, CustomSection, PortfolioCMSData } from "@/types/cms";

type FilterType = "all" | "fullstack" | "aisystems";

function BrandLogoC({
  letter = "C",
  className = "w-10 h-10",
}: {
  letter?: string;
  className?: string;
}) {
  const cleanLetter = (letter || "C").trim().toUpperCase().slice(0, 2);
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M24 4L41 14V34L24 44L7 34V14L24 4Z"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinejoin="miter"
      />
      {cleanLetter === "C" ? (
        <path
          d="M31 18.5L27.5 15H20L16.5 18.5V29.5L20 33H27.5L31 29.5"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      ) : (
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Montserrat, sans-serif"
          fontWeight="800"
          fontSize="17"
        >
          {cleanLetter}
        </text>
      )}
    </svg>
  );
}

function NavCapsuleIcon({ id }: { id: string }) {
  switch (id) {
    case "about":
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5.5 19.5c1.5-3.2 4-4.5 6.5-4.5s5 1.3 6.5 4.5" />
        </svg>
      );
    case "skills":
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a4.2 4.2 0 0 1-5.6 5.6l-6.6 6.6a1.5 1.5 0 0 1-2.1-2.1l6.6-6.6a4.2 4.2 0 0 1 5.6-5.6l-4 3.2Z" />
          <path d="m5 5 5 5M14 14l5 5" />
        </svg>
      );
    case "portfolio":
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7a2 2 0 0 1 2-2h4.2l2 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
        </svg>
      );
    case "experience":
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="18" height="12" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12h18" />
        </svg>
      );
    case "hackathons":
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 21h8" />
          <path d="M12 17v4" />
          <path d="M7 4h10v6a5 5 0 0 1-10 0V4Z" />
          <path d="M7 6H4v2a3 3 0 0 0 3 3" />
          <path d="M17 6h3v2a3 3 0 0 1-3 3" />
        </svg>
      );
    case "contact":
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    default:
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
          <path d="M14 3v5h5" />
          <path d="M19 8v4" />
          <path d="M8 11h4M8 14h3" />
          <circle cx="17.5" cy="17.5" r="3.2" />
          <path d="M16.7 18.6v-2.2h1c.5 0 .8.3.8.7s-.3.7-.8.7h-1m.7 0 .8.8" />
        </svg>
      );
  }
}

function PillarWatermark({ icon }: { icon: string }) {
  if (icon === "design") {
    return (
      <svg className="w-12 h-12 text-black/10 absolute -top-1 left-0 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    );
  }
  if (icon === "development") {
    return (
      <svg className="w-12 h-12 text-black/10 absolute -top-1 left-0 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    );
  }
  return (
    <svg className="w-12 h-12 text-black/10 absolute -top-1 left-0 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function HatchDivider() {
  return (
    <div className="flex items-center justify-center gap-3 text-black" aria-hidden="true">
      <span className="w-12 h-[1.5px] bg-black" />
      <svg className="w-8 h-3" viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M2 2L6 10M8 2L12 10M16 10L20 2M22 10L26 2M28 2L32 10M34 2L38 10" />
      </svg>
      <span className="w-12 h-[1.5px] bg-black" />
    </div>
  );
}

function CustomSectionsBlock({
  sections,
  placement,
  surfaceBg,
}: {
  sections: CustomSection[];
  placement: CustomSection["placement"];
  surfaceBg: string;
}) {
  const matched = sections.filter((s) => s.placement === placement && s.items.length > 0);
  if (matched.length === 0) return null;

  return (
    <>
      {matched.map((sec) => (
        <section
          key={sec.id}
          style={{ backgroundColor: surfaceBg }}
          className="py-16 px-6 md:pl-24 md:pr-8 xl:px-6 border-t border-black/10"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-block px-8 py-3 editorial-frame-title text-base sm:text-lg uppercase text-black">
                {sec.heading}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sec.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/85 border-2 border-black p-6 flex flex-col justify-between"
                >
                  <div>
                    {item.subtitle && (
                      <div className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#4A4A4A]">
                        {item.subtitle}
                      </div>
                    )}
                    <h3 className="font-display text-lg font-extrabold text-black mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#333333] leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>
                  {item.link_url && (
                    <div className="mt-4">
                      <a
                        href={item.link_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bracket-btn inline-block px-4 py-1.5 font-display text-[11px] font-bold uppercase text-black"
                      >
                        {item.link_label || "OPEN LINK"}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

const FLOATING_NAV_ITEMS = [
  { id: "about", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Portfolio" },
  { id: "experience", label: "Experience" },
  { id: "hackathons", label: "Hackathons" },
  { id: "contact", label: "Contact" },
];

export default function EditorialPortfolio() {
  const [cms, setCms] = useState<PortfolioCMSData>(DEFAULT_CMS_CLIENT);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");
  const [activeCaseStudy, setActiveCaseStudy] = useState<CMSProject | null>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [showVerticalNav, setShowVerticalNav] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");

  // Contact form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const theme = getTheme(cms.theme_id);

  // Hydrate live CMS state from NeonDB Django API
  useEffect(() => {
    fetchPublicCMS()
      .then((data) => {
        if (data && data.hero_name) {
          setCms({
            ...DEFAULT_CMS_CLIENT,
            ...data,
            hackathons: Array.isArray(data.hackathons)
              ? data.hackathons
              : DEFAULT_CMS_CLIENT.hackathons,
          });
        }
      })
      .catch(() => {
        // Keep clean fallback snapshot if API is temporarily offline
      });
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [cms]);

  // Close modal on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCaseStudy(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Switch Top Navbar -> Left Vertical Capsule (Desktop) / Top Horizontal Capsule (Mobile)
  useEffect(() => {
    let ticking = false;
    const sectionIds = ["about", "skills", "portfolio", "experience", "hackathons", "contact"];

    const updateNavState = () => {
      ticking = false;
      const aboutEl = document.getElementById("about");
      if (!aboutEl) return;

      const aboutTop = aboutEl.getBoundingClientRect().top;
      setShowVerticalNav(aboutTop <= 160);

      let current = "about";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: boolean; email?: boolean; message?: boolean } = {};
    if (name.trim().length < 2) nextErrors.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = true;
    if (message.trim().length < 6) nextErrors.message = true;

    setErrors(nextErrors);
    setSuccessMsg(null);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: phone.trim() ? `Portfolio Inquiry (Phone: ${phone.trim()})` : "Portfolio Inquiry",
        message: message.trim(),
        building_context: "Editorial Portfolio",
      });
      setSuccessMsg(`Thank you, ${name.trim()}. ${res.message} (${email.trim()})`);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Could not deliver your message right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const filteredProjects = cms.projects.filter(
    (p) => filter === "all" || p.categories.includes(filter)
  );

  const topPillars = cms.pillars.slice(0, 2);
  const extraPillars = cms.pillars.slice(2);

  return (
    <div className="bg-white text-black">
      {/* =====================================================================
           DESKTOP LEFT VERTICAL CAPSULE BAR (md+): ABOUT TO FOOTER
      ====================================================================== */}
      <aside
        aria-label="Vertical Section Navigation"
        className={`hidden md:flex fixed left-4 lg:left-5 top-1/2 -translate-y-1/2 z-40 transition-all duration-500 ease-out ${showVerticalNav
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 -translate-x-10 pointer-events-none"
          }`}
      >
        <div
          style={{
            background: `linear-gradient(to bottom, ${theme.spotlightBg}, ${theme.darkSectionBg})`,
          }}
          className="flex flex-col items-center gap-2 rounded-full text-white border border-white/15 px-2.5 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          <a
            href="#top"
            title="Back to Top"
            aria-label="Back to Top"
            className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors"
          >
            <BrandLogoC letter={cms.logo_letter} className="w-7 h-7" />
          </a>

          <div className="h-3.5 w-px bg-white/25 my-0.5" />

          {FLOATING_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-label={item.label}
                className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${isActive
                    ? "bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.28)_0%,_rgba(255,255,255,0.08)_70%,_transparent_100%)] text-white shadow-[0_0_20px_rgba(255,255,255,0.38)] ring-1 ring-white/30"
                    : "text-white/55 hover:text-white hover:bg-white/10"
                  }`}
              >
                <NavCapsuleIcon id={item.id} />
                <span className="pointer-events-none absolute left-13 whitespace-nowrap rounded-full bg-black/90 border border-white/15 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-wider text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5">
                  {item.label}
                </span>
              </a>
            );
          })}

          <div className="h-2" />

          <a
            href={cms.resume_url || "/Chhayakanta_Resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume PDF"
            className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/80 hover:bg-white hover:text-black transition-all duration-200"
          >
            <NavCapsuleIcon id="resume" />
            <span className="pointer-events-none absolute left-13 whitespace-nowrap rounded-full bg-black/90 border border-white/15 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-wider text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5">
              Resume PDF
            </span>
          </a>
        </div>
      </aside>

      {/* =====================================================================
           MOBILE TOP HORIZONTAL CAPSULE BAR (< md): ABOUT TO FOOTER
      ====================================================================== */}
      <nav
        aria-label="Mobile Section Navigation"
        className={`flex md:hidden fixed top-3 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ease-out ${showVerticalNav
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-8 pointer-events-none"
          }`}
      >
        <div
          style={{
            background: `linear-gradient(to right, ${theme.spotlightBg}, ${theme.darkSectionBg})`,
          }}
          className="flex items-center gap-1 rounded-full text-white border border-white/15 px-2.5 py-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          <a
            href="#top"
            title="Back to Top"
            aria-label="Back to Top"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors"
          >
            <BrandLogoC letter={cms.logo_letter} className="w-5 h-5" />
          </a>

          <div className="w-2.5 h-px bg-white/25 mx-0.5" />

          {FLOATING_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-label={item.label}
                title={item.label}
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${isActive
                    ? "bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.28)_0%,_rgba(255,255,255,0.08)_70%,_transparent_100%)] text-white shadow-[0_0_16px_rgba(255,255,255,0.38)] ring-1 ring-white/30"
                    : "text-white/60 hover:text-white"
                  }`}
              >
                <NavCapsuleIcon id={item.id} />
              </a>
            );
          })}

          <a
            href={cms.resume_url || "/Chhayakanta_Resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume PDF"
            title="Resume PDF"
            className="ml-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/85 hover:bg-white hover:text-black transition-colors"
          >
            <NavCapsuleIcon id="resume" />
          </a>
        </div>
      </nav>

      {/* =====================================================================
           1. HERO SECTION — MOBILE: FULL DARK + PORTRAIT + SLANTED OVERLAY
              DESKTOP: LEFT THEME CANVAS + DIAGONAL SLASH + DARK RIGHT PANEL
      ====================================================================== */}
      <header
        id="top"
        style={{ backgroundColor: theme.heroRightBg }}
        className="relative w-full h-[100svh] min-h-[640px] max-h-[960px] overflow-hidden"
      >
        {/* Desktop Left Background Canvas matching active theme */}
        <div
          style={{ backgroundColor: theme.heroLeftBg }}
          className="hidden lg:block absolute inset-0 z-0"
        />

        {/* Desktop Attached Right Dark Panel with Diagonal Slash */}
        <div
          style={{ backgroundColor: theme.heroRightBg }}
          className="hidden lg:block hero-right-black-panel absolute inset-y-0 right-0 w-[56%] z-10"
        />

        {/* Top Navigation Bar */}
        <nav
          className={`relative z-30 max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 flex items-center justify-between transition-opacity duration-300 ${showVerticalNav ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
        >
          <a
            href="#top"
            aria-label={`${cms.hero_name} Home`}
            className="inline-flex items-center gap-3 group"
          >
            <BrandLogoC
              letter={cms.logo_letter}
              className="w-10 h-10 sm:w-11 sm:h-11 text-white lg:text-black transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          <div className="hidden lg:flex items-center gap-9 lg:gap-11 font-display text-[14px] font-semibold tracking-wide text-white">
            <a href="#about" className="hover:opacity-75 transition-opacity">
              About me
            </a>
            <a href="#skills" className="hover:opacity-75 transition-opacity">
              Skills
            </a>
            <a href="#portfolio" className="hover:opacity-75 transition-opacity">
              Portfolio
            </a>
            <a
              href={cms.resume_url || "/Chhayakanta_Resume.pdf"}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-75 transition-opacity"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-white text-black font-display text-[12px] font-bold tracking-[0.14em] uppercase hover:opacity-90 transition-all shadow-sm"
            >
              CONTACT ME
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 text-white hover:opacity-75 transition-opacity"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden relative z-40 mx-6 mt-3 rounded-xl bg-white border-2 border-black p-4 shadow-2xl space-y-2 font-display text-sm font-semibold text-black">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-neutral-100">
              About me
            </a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-neutral-100">
              Skills
            </a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-neutral-100">
              Portfolio
            </a>
            <a
              href={cms.resume_url || "/Chhayakanta_Resume.pdf"}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-neutral-100"
            >
              Resume PDF
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-full bg-black text-white text-center text-xs font-bold tracking-widest uppercase">
              CONTACT ME
            </a>
          </div>
        )}

        {/* MOBILE HERO VIEW (< lg) */}
        <div className="lg:hidden absolute inset-0 z-10 flex items-end justify-center overflow-hidden">
          <img
            src={cms.portrait_url || "/images/chhayakanta-portrait.png"}
            alt={`${cms.hero_name} Portrait`}
            className="h-[88%] w-auto max-w-none object-contain object-bottom translate-x-4 select-none"
          />

          <div className="mobile-hero-slant absolute inset-x-0 bottom-0 z-20 bg-neutral-700/75 backdrop-blur-[2px] pt-16 pb-7 px-6">
            <div className="flex items-end justify-between gap-4">
              <div className="text-left">
                <p className="font-display text-sm font-bold text-white tracking-tight">
                  {cms.hero_greeting}
                </p>
                <h1 className="font-display text-[26px] sm:text-3xl font-extrabold text-white tracking-tight leading-tight mt-0.5">
                  {cms.hero_name}
                </h1>
                <p className="font-display text-xs font-semibold text-white/85 mt-1 tracking-wide">
                  {cms.hero_subtitle}
                </p>
              </div>

              <div className="flex flex-col items-center gap-3.5 shrink-0 pb-0.5">
                <a href={`mailto:${cms.email}`} aria-label="Email" className="text-white hover:opacity-75 transition-opacity">
                  <span className="font-display text-xl font-extrabold leading-none block">@</span>
                </a>
                <a href={cms.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white hover:opacity-75 transition-opacity">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
                <a href={cms.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white hover:opacity-75 transition-opacity">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP HERO SPLIT CONTAINER (lg+) */}
        <div className="hidden lg:grid relative z-20 max-w-[1380px] mx-auto h-[calc(100%-84px)] grid-cols-12 items-center">
          <div className="col-span-6 pl-14 xl:pl-16 pr-8 flex flex-col justify-center">
            <div className="max-w-xl">
              <p className="font-display text-xl font-bold text-black tracking-tight mb-3">
                {cms.hero_greeting}
              </p>
              <h1 className="font-display text-5xl xl:text-[54px] font-extrabold text-black tracking-tight leading-[1.08]">
                {cms.hero_name}
              </h1>
              <p
                style={{ color: theme.heroSubtitleColor }}
                className="font-display text-base font-semibold mt-3.5 tracking-wide"
              >
                {cms.hero_subtitle}
              </p>

              <div className="flex items-center gap-5 mt-14">
                <a
                  href={`mailto:${cms.email}`}
                  aria-label="Email"
                  title={cms.email}
                  style={{ backgroundColor: theme.socialTileBg }}
                  className="social-tile w-[52px] h-[52px] rounded-sm flex items-center justify-center text-black"
                >
                  <span className="font-display text-xl font-extrabold leading-none">@</span>
                </a>

                <a
                  href={cms.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  style={{ backgroundColor: theme.socialTileBg }}
                  className="social-tile w-[52px] h-[52px] rounded-sm flex items-center justify-center text-black"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>

                <a
                  href={cms.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  style={{ backgroundColor: theme.socialTileBg }}
                  className="social-tile w-[52px] h-[52px] rounded-sm flex items-center justify-center text-black"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="col-span-6 relative h-full w-full flex items-end justify-center overflow-hidden group">
            <img
              src={cms.portrait_url || "/images/chhayakanta-portrait.png"}
              alt={`${cms.hero_name} Portrait`}
              className="portrait-black-blend h-[94%] w-auto max-w-full object-contain object-bottom select-none transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </div>
        </div>
      </header>

      {/* =====================================================================
           1B. DARK SPOTLIGHT BAND
      ====================================================================== */}
      <section
        style={{ backgroundColor: theme.spotlightBg }}
        className="relative w-full text-white overflow-hidden py-12 sm:py-14 px-6 sm:px-10 lg:px-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:flex items-center justify-center absolute -right-4 lg:right-12 -bottom-10 w-60 h-60 rounded-[2.2rem] border-[14px] border-black/45 rotate-[18deg]"
        >
          <span className="font-display text-[112px] font-extrabold tracking-tight text-black/45 leading-none">
            {cms.logo_letter || "C"}
          </span>
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto">
          <div className="max-w-3xl">
            <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.26em] text-white mb-4">
              {cms.spotlight_title}
            </h2>
            <p className="text-xs sm:text-[13.5px] text-neutral-300 leading-[1.8] font-body">
              {cms.spotlight_body}
            </p>
            <div className="mt-6">
              <a
                href="#experience"
                className="inline-block border-l-2 border-r-2 border-white px-5 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
              >
                {cms.spotlight_cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
           2. ABOUT ME — FRAMED EDITORIAL HEADER & 2-OVER-1 CRAFT PILLARS
      ====================================================================== */}
      <section
        id="about"
        style={{
          background: `radial-gradient(circle at center, ${theme.radialBgFrom} 0%, ${theme.radialBgTo} 100%)`,
        }}
        className="py-24 sm:py-28 px-6 md:pl-24 md:pr-8 xl:px-6"
      >
        <div className="max-w-4xl mx-auto text-center reveal">
          <div className="inline-block px-10 py-3.5 editorial-frame-title text-lg sm:text-xl uppercase text-black mb-10">
            {cms.about_title}
          </div>

          <p className="max-w-2xl mx-auto text-xs sm:text-[14px] text-[#333333] leading-[1.85] font-body">
            {cms.about_body}
          </p>

          <div className="mt-9">
            <a
              href="#portfolio"
              className="bracket-btn inline-block px-7 py-2 font-display text-[11px] font-bold uppercase text-black"
            >
              {cms.about_cta}
            </a>
          </div>

          <div className="my-16">
            <HatchDivider />
          </div>

          {topPillars.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 text-left mt-6 max-w-4xl mx-auto">
              {topPillars.map((pillar) => (
                <div key={pillar.id} className="relative pt-4 pl-6 reveal">
                  <PillarWatermark icon={pillar.icon} />
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.18em] text-black mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4A4A4A] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {extraPillars.length === 1 && (
            <div className="max-w-md mx-auto mt-12 sm:mt-14 text-left relative pt-4 pl-6 reveal">
              <PillarWatermark icon={extraPillars[0].icon} />
              <h3 className="font-display text-base font-bold uppercase tracking-[0.18em] text-black mb-3">
                {extraPillars[0].title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#4A4A4A] leading-relaxed">
                {extraPillars[0].description}
              </p>
            </div>
          )}

          {extraPillars.length > 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 text-left mt-12 sm:mt-14 max-w-4xl mx-auto">
              {extraPillars.map((pillar) => (
                <div key={pillar.id} className="relative pt-4 pl-6 reveal">
                  <PillarWatermark icon={pillar.icon} />
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.18em] text-black mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4A4A4A] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-16">
            <HatchDivider />
          </div>
        </div>
      </section>

      <CustomSectionsBlock
        sections={cms.custom_sections}
        placement="after_about"
        surfaceBg={theme.surfaceAltBg}
      />

      {/* =====================================================================
           3. SKILLS MATRIX — USING NOW / LEARNING / OTHER SKILLS
      ====================================================================== */}
      <section
        id="skills"
        style={{
          background: `radial-gradient(circle at center, ${theme.radialBgFrom} 0%, ${theme.radialBgTo} 100%)`,
        }}
        className="pt-8 pb-24 sm:pb-28 px-6 md:pl-24 md:pr-8 xl:px-6"
      >
        <div className="max-w-3xl mx-auto reveal">
          <div className="text-center mb-16">
            <div className="inline-block px-12 py-3.5 editorial-frame-title text-lg sm:text-xl uppercase text-black">
              SKILLS
            </div>
          </div>

          <div className="space-y-16">
            {cms.skill_groups.map((group) => (
              <div key={group.id}>
                <h3 className="font-display text-sm sm:text-[15px] font-bold uppercase tracking-[0.2em] text-black mb-10 text-center sm:text-left">
                  {group.heading}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-8">
                  {group.items.map((skill) => (
                    <div key={skill.id} className="skill-badge flex flex-col items-center text-center">
                      <div className="w-14 h-14 flex items-center justify-center mb-3">
                        <SkillIcon
                          iconKey={skill.icon_key}
                          name={skill.name}
                          imageUrl={skill.image_url}
                        />
                      </div>
                      <span className="font-display text-[11px] font-medium tracking-[0.18em] uppercase text-[#333333]">
                        {skill.name}
                        {skill.sublabel ? (
                          <>
                            <br />
                            {skill.sublabel}
                          </>
                        ) : null}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CustomSectionsBlock
        sections={cms.custom_sections}
        placement="after_skills"
        surfaceBg={theme.surfaceAltBg}
      />

      {/* =====================================================================
           4. PORTFOLIO SHOWCASE — FILTERABLE GRID + CASE STUDY MODALS
      ====================================================================== */}
      <section
        id="portfolio"
        style={{ backgroundColor: theme.darkSectionBg }}
        className="text-white md:pl-20 md:pr-4 xl:px-0"
      >
        <div
          style={{ background: theme.darkSectionHeaderGrad }}
          className="relative py-20 px-6 border-b border-white/10 text-center"
        >
          <div className="inline-block px-10 py-3.5 editorial-frame-title-light text-lg sm:text-xl uppercase text-white">
            PORTFOLIO
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 pt-10 pb-8 flex items-center justify-center gap-6 sm:gap-12 border-b border-white/15 font-display text-xs font-bold tracking-[0.2em] uppercase">
          {(
            [
              { id: "all", label: "ALL" },
              { id: "fullstack", label: "FULL-STACK" },
              { id: "aisystems", label: "AI & SYSTEMS" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`pb-3 border-b-2 transition-colors ${filter === tab.id
                  ? "border-white text-white"
                  : "border-transparent text-neutral-400 hover:text-white"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.key}
                onClick={() => {
                  setActiveCaseStudy(project);
                  setActiveSlideIdx(0);
                }}
                className="group relative aspect-[4/3] bg-neutral-900 border border-white/10 overflow-hidden cursor-pointer"
              >
                {project.imageUrl ? (
                  <div className="w-full h-full relative transition-transform duration-500 group-hover:scale-105">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/75 p-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-display tracking-widest uppercase text-neutral-200">
                        <span>{project.eyebrow}</span>
                        <span>
                          {project.metric}
                          {project.galleryImages && project.galleryImages.length > 1
                            ? ` · ${project.galleryImages.length} SCREENS`
                            : ""}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {project.title}
                        </h3>
                        <p className="text-xs text-neutral-300 mt-0.5">
                          {project.shortDesc}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-neutral-800 via-neutral-900 to-black transition-transform duration-500 group-hover:scale-105">
                    <div className="flex items-center justify-between text-[11px] font-display tracking-widest uppercase text-neutral-400">
                      <span>{project.eyebrow}</span>
                      <span>{project.metric}</span>
                    </div>

                    {project.previewType === "telemetry" && (
                      <div className="my-auto py-4">
                        <div className="w-full h-24 rounded border border-white/20 p-3 flex items-center justify-between bg-black/40">
                          <div className="space-y-1.5">
                            <div className="w-24 h-2 bg-white/80 rounded-full" />
                            <div className="w-16 h-2 bg-white/30 rounded-full" />
                          </div>
                          <div className="w-12 h-12 border-2 border-dashed border-white/70 flex items-center justify-center font-display text-[10px] font-bold">
                            RC4
                          </div>
                        </div>
                      </div>
                    )}

                    {project.previewType === "rag" && (
                      <div className="my-auto py-4 space-y-2">
                        <div className="w-4/5 px-3 py-2 rounded bg-white text-black font-display text-[10px] font-bold">
                          Query college admissions...
                        </div>
                        <div className="w-3/4 ml-auto px-3 py-2 rounded border border-white/25 text-white font-display text-[10px]">
                          IBM Granite grounded answer
                        </div>
                      </div>
                    )}

                    {project.previewType === "wisbees" && (
                      <div className="my-auto py-4">
                        <div className="w-full h-24 rounded bg-white text-black p-3.5 flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <span className="font-display text-xs font-extrabold">
                              WISBEES BUZZ
                            </span>
                            <span className="w-2 h-2 rounded-full bg-black" />
                          </div>
                          <div className="space-y-1.5">
                            <div className="w-3/4 h-2 bg-black/80 rounded-full" />
                            <div className="w-1/2 h-2 bg-black/30 rounded-full" />
                          </div>
                        </div>
                      </div>
                    )}

                    {project.previewType === "erp" && (
                      <div className="my-auto py-4">
                        <div className="w-full h-24 rounded border border-white/20 p-3 grid grid-cols-2 gap-2.5 bg-white/5">
                          <div className="border border-white/15 p-2 flex flex-col justify-between">
                            <span className="text-[9px] font-display text-neutral-400">
                              RBAC
                            </span>
                            <span className="font-display text-sm font-bold">
                              5 ROLES
                            </span>
                          </div>
                          <div className="border border-white/15 p-2 flex flex-col justify-between">
                            <span className="text-[9px] font-display text-neutral-400">
                              STACK
                            </span>
                            <span className="font-display text-sm font-bold">
                              MERN
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {project.previewType === "ecopack" && (
                      <div className="my-auto py-4">
                        <div className="w-full h-24 rounded border border-white/20 p-3 flex items-end gap-2 bg-black/40">
                          <div className="flex-1 bg-white/30 h-8" />
                          <div className="flex-1 bg-white/50 h-12" />
                          <div className="flex-1 bg-white/80 h-16" />
                          <div className="flex-1 bg-white h-14" />
                          <div className="flex-1 bg-white/60 h-10" />
                        </div>
                      </div>
                    )}

                    {(project.previewType === "reframe" || project.previewType === "image") && (
                      <div className="my-auto py-4 grid grid-cols-3 gap-2">
                        <div className="h-20 rounded bg-white/10 border border-white/15 p-2 flex flex-col justify-end">
                          <div className="w-full h-1.5 bg-white/70" />
                        </div>
                        <div className="h-20 rounded bg-white/20 border border-white/30 p-2 flex flex-col justify-end">
                          <div className="w-full h-1.5 bg-white" />
                        </div>
                        <div className="h-20 rounded bg-white/10 border border-white/15 p-2 flex flex-col justify-end">
                          <div className="w-full h-1.5 bg-white/70" />
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        {project.shortDesc}
                      </p>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-black/88 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col items-center justify-center text-center">
                  <span className="font-display text-[10px] tracking-[0.22em] uppercase text-neutral-400 mb-2">
                    {project.hoverTech}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed mb-5">
                    {project.hoverDesc}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span className="px-4 py-2 border-x-2 border-white font-display text-[11px] font-bold tracking-[0.18em] uppercase text-white">
                      VIEW CASE STUDY
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-2 bg-white text-black font-display text-[10px] font-bold tracking-[0.15em] uppercase hover:bg-neutral-200 transition-colors"
                      >
                        LIVE ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-2 border border-white/60 text-white font-display text-[10px] font-bold tracking-[0.15em] uppercase hover:bg-white hover:text-black transition-colors"
                      >
                        GITHUB ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-center font-display text-xs tracking-[0.2em] uppercase text-neutral-400 mt-12">
            And many more to come!
          </p>
        </div>
      </section>

      <CustomSectionsBlock
        sections={cms.custom_sections}
        placement="after_portfolio"
        surfaceBg={theme.surfaceAltBg}
      />

      {/* =====================================================================
           5. EXPERIENCE & MILESTONES — EDITORIAL TIMELINE
      ====================================================================== */}
      <section
        id="experience"
        style={{ backgroundColor: theme.surfaceAltBg }}
        className="py-24 sm:py-28 px-6 md:pl-24 md:pr-8 xl:px-6 border-b border-black/10"
      >
        <div className="max-w-4xl mx-auto reveal">
          <div className="text-center mb-16">
            <div className="inline-block px-9 py-3.5 editorial-frame-title text-lg sm:text-xl uppercase text-black">
              EXPERIENCE
            </div>
          </div>

          <div className="space-y-8 border-l-2 border-black pl-6 sm:pl-10 ml-2 sm:ml-6">
            {cms.experiences.map((exp) => (
              <div key={exp.id} className="relative reveal">
                <span
                  style={{ borderColor: theme.surfaceAltBg }}
                  className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-3.5 h-3.5 rounded-full bg-black border-2"
                />
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-display text-base sm:text-lg font-bold text-black">
                    {exp.role}
                  </h3>
                  <span className="font-display text-xs font-bold uppercase tracking-widest text-[#4A4A4A]">
                    {exp.period}
                  </span>
                </div>
                <div className="font-display text-xs font-semibold uppercase tracking-wider text-black/80 mt-0.5">
                  {exp.company}
                </div>
                <p className="text-xs sm:text-sm text-[#333333] leading-relaxed mt-2.5">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CustomSectionsBlock
        sections={cms.custom_sections}
        placement="after_experience"
        surfaceBg={theme.surfaceAltBg}
      />

      {/* =====================================================================
           5B. HACKATHONS & COMPETITIONS
      ====================================================================== */}
      {(cms.hackathons || []).length > 0 && (
        <section
          id="hackathons"
          style={{
            background: `radial-gradient(circle at 50% 25%, ${theme.radialBgFrom} 0%, ${theme.radialBgTo} 100%)`,
          }}
          className="py-24 sm:py-28 px-6 md:pl-24 md:pr-8 xl:px-6 border-b border-black/10"
        >
          <div className="max-w-4xl mx-auto reveal">
            <div className="text-center mb-16">
              <div className="inline-block px-9 py-3.5 editorial-frame-title text-lg sm:text-xl uppercase text-black">
                HACKATHONS
              </div>
            </div>

            <div
              className={
                (cms.hackathons || []).length === 1
                  ? "max-w-2xl mx-auto"
                  : "grid grid-cols-1 md:grid-cols-2 gap-6"
              }
            >
              {(cms.hackathons || []).map((hack) => (
                <article
                  key={hack.id}
                  className="bg-white/95 border-2 border-black shadow-sm reveal flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {hack.image_url && (
                      <div className="border-b-2 border-black bg-[#090B12] overflow-hidden">
                        <img
                          src={hack.image_url}
                          alt={`${hack.title} Showcase`}
                          className="w-full h-56 sm:h-64 object-cover object-top"
                        />
                      </div>
                    )}

                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-block bg-black text-white px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em]">
                          {hack.badge || "HACKATHON"}
                        </span>
                        <span className="font-display text-xs font-bold uppercase tracking-widest text-[#4A4A4A]">
                          {hack.date}
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-black mt-4">
                        {hack.title}
                      </h3>
                      <div className="font-display text-xs font-semibold uppercase tracking-wider text-black/75 mt-1">
                        {hack.event}
                      </div>
                      <p className="text-xs sm:text-sm text-[#333333] leading-relaxed mt-3">
                        {hack.description}
                      </p>

                      {(hack.link_url || hack.github_url) && (
                        <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap gap-3">
                          {hack.link_url && (
                            <a
                              href={hack.link_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 bg-black text-white font-display text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                            >
                              {hack.link_label || "LIVE PROJECT"} ↗
                            </a>
                          )}
                          {hack.github_url && (
                            <a
                              href={hack.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bracket-btn inline-block px-4 py-1.5 font-display text-[11px] font-bold uppercase text-black"
                            >
                              GITHUB REPO ↗
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CustomSectionsBlock
        sections={cms.custom_sections}
        placement="after_hackathons"
        surfaceBg={theme.surfaceAltBg}
      />

      {/* =====================================================================
           6. CONTACT — MINIMALIST EDITORIAL FORM WITH VERTICAL BRACKET SUBMIT
      ====================================================================== */}
      <section id="contact" className="py-24 sm:py-28 px-6 md:pl-24 md:pr-8 xl:px-6 bg-white">
        <div className="max-w-xl mx-auto text-center reveal">
          <div className="inline-block px-10 py-3.5 editorial-frame-title text-lg sm:text-xl uppercase text-black mb-8">
            {cms.contact_title}
          </div>

          <p className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed mb-8">
            {cms.contact_intro} <strong className="text-black">{cms.email}</strong>.
          </p>

          <div className="mb-12">
            <HatchDivider />
          </div>

          <form onSubmit={handleContactSubmit} noValidate className="space-y-8 text-left">
            <div>
              <input
                type="text"
                placeholder="ENTER YOUR NAME*"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b-[3px] border-l-[3px] border-black px-3.5 py-2.5 font-display text-xs font-semibold tracking-wider text-black placeholder-[#666666] focus:outline-none focus:bg-neutral-50 transition-colors"
              />
              {errors.name && (
                <p className="font-display text-[11px] font-semibold text-red-600 mt-1.5">
                  Please enter your name.
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="ENTER YOUR EMAIL*"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b-[3px] border-l-[3px] border-black px-3.5 py-2.5 font-display text-xs font-semibold tracking-wider text-black placeholder-[#666666] focus:outline-none focus:bg-neutral-50 transition-colors"
              />
              {errors.email && (
                <p className="font-display text-[11px] font-semibold text-red-600 mt-1.5">
                  Please enter a valid email address.
                </p>
              )}
            </div>

            <div>
              <input
                type="tel"
                placeholder="PHONE NUMBER (OPTIONAL)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent border-b-[3px] border-l-[3px] border-black px-3.5 py-2.5 font-display text-xs font-semibold tracking-wider text-black placeholder-[#666666] focus:outline-none focus:bg-neutral-50 transition-colors"
              />
            </div>

            <div>
              <textarea
                rows={4}
                placeholder="YOUR MESSAGE*"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-transparent border-b-[3px] border-l-[3px] border-black px-3.5 py-2.5 font-display text-xs font-semibold tracking-wider text-black placeholder-[#666666] focus:outline-none focus:bg-neutral-50 transition-colors resize-none"
              />
              {errors.message && (
                <p className="font-display text-[11px] font-semibold text-red-600 mt-1.5">
                  Please write a brief message.
                </p>
              )}
            </div>

            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={submitting}
                className="bracket-btn px-10 py-3 font-display text-xs font-bold uppercase text-black disabled:opacity-50"
              >
                {submitting ? "SENDING..." : "SUBMIT"}
              </button>
            </div>
          </form>

          {successMsg && (
            <div className="mt-8 p-5 border-2 border-black bg-neutral-100 text-left">
              <div className="font-display text-xs font-extrabold uppercase tracking-wider text-black mb-1">
                MESSAGE DELIVERED
              </div>
              <p className="text-xs text-[#333333] leading-relaxed">{successMsg}</p>
            </div>
          )}

          {submitError && (
            <div className="mt-8 p-5 border-2 border-red-600 bg-red-50 text-left">
              <div className="font-display text-xs font-extrabold uppercase tracking-wider text-red-700 mb-1">
                DELIVERY FAILED
              </div>
              <p className="text-xs text-red-700 leading-relaxed">{submitError}</p>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
           7. FOOTER — SOLID DARK THEME SECTION WITH BACK TO TOP & SOCIALS
      ====================================================================== */}
      <footer
        style={{ backgroundColor: theme.darkSectionBg }}
        className="text-white py-14 px-6 text-center"
      >
        <div className="max-w-4xl mx-auto">
          <a href="#top" className="inline-flex flex-col items-center gap-2 group mb-8">
            <svg className="w-4 h-4 text-white transition-transform duration-300 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
            <span className="font-display text-[11px] font-bold tracking-[0.24em] uppercase text-white">
              BACK TO TOP
            </span>
          </a>

          <div className="flex items-center justify-center gap-6 mb-8">
            <a href={cms.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white/80 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            {cms.leetcode_url && (
              <a href={cms.leetcode_url} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="text-white/80 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                </svg>
              </a>
            )}
            <a href={cms.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/80 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a href={`mailto:${cms.email}`} aria-label="Email" className="text-white/80 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>

          <p className="font-display text-xs text-neutral-400 tracking-wide">
            &copy; 2026 <strong className="text-white font-semibold">{cms.hero_name}</strong>. All Rights Reserved.
          </p>

          <div className="mt-4">
            <a
              href="/admin"
              className="font-display text-[10px] uppercase tracking-[0.2em] text-neutral-500 hover:text-white transition-colors"
            >
              Admin Login
            </a>
          </div>
        </div>
      </footer>

      {/* =====================================================================
           MODAL: PROJECT CASE STUDY INSPECTOR
      ====================================================================== */}
      {activeCaseStudy && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCaseStudy(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-xl bg-white text-black border-4 border-black p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b-2 border-black">
              <div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#4A4A4A]">
                  {activeCaseStudy.subtitle}
                </span>
                <h3 className="font-display text-2xl font-extrabold text-black mt-1">
                  {activeCaseStudy.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close Case Study"
                onClick={() => setActiveCaseStudy(null)}
                className="p-2 bg-black text-white hover:bg-neutral-800 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {(() => {
              const slides = Array.from(
                new Set(
                  [
                    activeCaseStudy.imageUrl,
                    ...(activeCaseStudy.galleryImages || []),
                  ].filter(Boolean) as string[]
                )
              );
              if (slides.length === 0) return null;
              const safeIdx = Math.min(activeSlideIdx, slides.length - 1);
              return (
                <div className="mb-5">
                  <div className="relative border-2 border-black bg-[#060A12] overflow-hidden">
                    <img
                      src={slides[safeIdx]}
                      alt={`${activeCaseStudy.title} Screen ${safeIdx + 1}`}
                      className="w-full h-56 sm:h-72 object-contain"
                    />
                    {slides.length > 1 && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous Screen"
                          onClick={() =>
                            setActiveSlideIdx((safeIdx - 1 + slides.length) % slides.length)
                          }
                          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/80 text-white border border-white/30 flex items-center justify-center font-bold hover:bg-black"
                        >
                          &lsaquo;
                        </button>
                        <button
                          type="button"
                          aria-label="Next Screen"
                          onClick={() => setActiveSlideIdx((safeIdx + 1) % slides.length)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/80 text-white border border-white/30 flex items-center justify-center font-bold hover:bg-black"
                        >
                          &rsaquo;
                        </button>
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/85 text-white font-display text-[10px] font-bold tracking-wider uppercase border border-white/25">
                          {safeIdx + 1} / {slides.length}
                        </span>
                      </>
                    )}
                  </div>
                  {slides.length > 1 && (
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {slides.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setActiveSlideIdx(idx)}
                          className={`border-2 overflow-hidden bg-[#060A12] transition-all ${safeIdx === idx
                              ? "border-black ring-2 ring-black"
                              : "border-black/25 opacity-65 hover:opacity-100"
                            }`}
                        >
                          <img
                            src={src}
                            alt={`Thumbnail ${idx + 1}`}
                            className="w-full h-14 object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            <p className="text-sm text-[#333333] leading-relaxed mb-5">
              {activeCaseStudy.summary}
            </p>

            <div className="mb-5">
              <div className="font-display text-xs font-bold uppercase tracking-widest text-black mb-2">
                Architecture &amp; Key Highlights
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#333333] list-disc list-inside">
                {activeCaseStudy.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/15">
              <div className="flex flex-wrap gap-1.5 font-display text-[11px] font-bold uppercase">
                {activeCaseStudy.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 border border-black bg-neutral-100">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {activeCaseStudy.githubUrl && (
                  <a
                    href={activeCaseStudy.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border-2 border-black text-black font-display text-xs font-bold uppercase tracking-wider hover:bg-neutral-100 transition-colors"
                  >
                    GITHUB
                  </a>
                )}
                {activeCaseStudy.liveUrl && (
                  <a
                    href={activeCaseStudy.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border-2 border-black bg-black text-white font-display text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                  >
                    LIVE
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  className="px-5 py-2 bg-black text-white font-display text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
