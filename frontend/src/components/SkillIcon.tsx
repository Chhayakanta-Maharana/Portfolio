"use client";

import React from "react";

interface SkillIconProps {
  iconKey: string;
  name: string;
  imageUrl?: string;
}

export const AVAILABLE_ICON_KEYS = [
  { key: "python", label: "Python" },
  { key: "javascript", label: "JavaScript" },
  { key: "react", label: "React" },
  { key: "nextjs", label: "Next.js" },
  { key: "django", label: "Django" },
  { key: "tailwind", label: "Tailwind CSS" },
  { key: "git", label: "Git" },
  { key: "postgresql", label: "PostgreSQL" },
  { key: "nodejs", label: "Node.js" },
  { key: "golang", label: "Golang" },
  { key: "mongodb", label: "MongoDB" },
  { key: "typescript", label: "TypeScript" },
  { key: "english", label: "English Flag" },
  { key: "hindi", label: "India Flag" },
  { key: "cpp", label: "C++" },
  { key: "c", label: "C" },
  { key: "docker", label: "Docker" },
  { key: "aws", label: "AWS" },
  { key: "expressjs", label: "Express.js" },
  { key: "bootstrap", label: "Bootstrap" },
  { key: "ibmcloud", label: "IBM Cloud" },
  { key: "restapi", label: "REST APIs" },
  { key: "datascience", label: "Data Science" },
  { key: "ml", label: "Machine Learning" },
  { key: "deeplearning", label: "Deep Learning" },
  { key: "genai", label: "Generative AI" },
  { key: "redis", label: "Redis" },
  { key: "flask", label: "Flask / API" },
  { key: "ai", label: "AI / ML" },
  { key: "custom", label: "Monogram Badge" },
];

export default function SkillIcon({ iconKey, name, imageUrl }: SkillIconProps) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className="w-12 h-12 object-contain"
      />
    );
  }

  switch (iconKey) {
    case "python":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <path
            fill="#3776AB"
            d="M23.7 4C14.8 4 15.4 7.8 15.4 7.8v4h8.5v1.2H12S6 12.3 6 21.1c0 8.8 5.2 8.5 5.2 8.5h3.1v-4.1s-.2-5.2 5.1-5.2h8.8s4.9.1 4.9-4.7V8.8S33.9 4 23.7 4zm-4.8 2.8c.9 0 1.6.7 1.6 1.6s-.7 1.6-1.6 1.6-1.6-.7-1.6-1.6.7-1.6 1.6-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M24.3 44c8.9 0 8.3-3.8 8.3-3.8v-4h-8.5V35H36s6 .7 6-8.1c0-8.8-5.2-8.5-5.2-8.5h-3.1v4.1s.2 5.2-5.1 5.2h-8.8s-4.9-.1-4.9 4.7v6.8S14.1 44 24.3 44zm4.8-2.8c-.9 0-1.6-.7-1.6-1.6s.7-1.6 1.6-1.6 1.6.7 1.6 1.6-.7 1.6-1.6 1.6z"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <rect x="6" y="6" width="36" height="36" fill="#F7DF1E" />
          <text
            x="30"
            y="37"
            textAnchor="middle"
            fill="#000000"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontSize="16"
          >
            JS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="4" fill="#00D8FF" />
          <ellipse cx="24" cy="24" rx="19" ry="7.5" stroke="#00D8FF" strokeWidth="2.2" />
          <ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(60 24 24)" stroke="#00D8FF" strokeWidth="2.2" />
          <ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(120 24 24)" stroke="#00D8FF" strokeWidth="2.2" />
        </svg>
      );
    case "nextjs":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="18" fill="#000000" />
          <path d="M17 31V17L32 35" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="30" y1="17" x2="30" y2="27" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "django":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <rect x="6" y="6" width="36" height="36" rx="6" fill="#092E20" />
          <text x="24" y="30" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="16">
            dj
          </text>
        </svg>
      );
    case "tailwind":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="#06B6D4">
          <path d="M24 13c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.5 3.8 2.7 2 2 4.3 4.3 9.2 4.3 5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.5-3.8-2.7C31.2 15.3 28.9 13 24 13zM14 25c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.5 3.8 2.7 2 2 4.3 4.3 9.2 4.3 5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.5-3.8-2.7C21.2 27.3 18.9 25 14 25z" />
        </svg>
      );
    case "git":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <rect x="10" y="10" width="28" height="28" rx="4" transform="rotate(45 24 24)" fill="#F05032" />
          <circle cx="24" cy="18" r="2.5" fill="#FFF" />
          <circle cx="24" cy="30" r="2.5" fill="#FFF" />
          <circle cx="30" cy="24" r="2.5" fill="#FFF" />
          <path d="M24 18V30M24 21L30 24" stroke="#FFF" strokeWidth="2" />
        </svg>
      );
    case "postgresql":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="18" fill="#336791" />
          <text x="24" y="28" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12">
            SQL
          </text>
        </svg>
      );
    case "nodejs":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <polygon fill="none" stroke="#5FA04E" strokeWidth="3" points="24,5 41,14.8 41,33.2 24,43 7,33.2 7,14.8" />
          <text x="24" y="29" textAnchor="middle" fill="#5FA04E" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="13">
            JS
          </text>
        </svg>
      );
    case "golang":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <rect x="6" y="12" width="36" height="24" rx="12" fill="#00ADD8" />
          <text x="24" y="29" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="14">
            GO
          </text>
        </svg>
      );
    case "mongodb":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <path fill="#47A248" d="M24 5C18 13 15 20 15 27c0 6 4 11 9 14 5-3 9-8 9-14 0-7-3-14-9-22z" />
          <path d="M24 14v29" stroke="#C5E1A5" strokeWidth="1.6" />
        </svg>
      );
    case "typescript":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <rect x="6" y="6" width="36" height="36" rx="3" fill="#3178C6" />
          <text x="29" y="36" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="17">
            TS
          </text>
        </svg>
      );
    case "english":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <defs>
            <clipPath id="ukCircleSkill">
              <circle cx="24" cy="24" r="18" />
            </clipPath>
          </defs>
          <g clipPath="url(#ukCircleSkill)">
            <rect x="6" y="6" width="36" height="36" fill="#012169" />
            <path d="M6 6L42 42M42 6L6 42" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M6 6L42 42M42 6L6 42" stroke="#C8102E" strokeWidth="3" />
            <path d="M24 6V42M6 24H42" stroke="#FFFFFF" strokeWidth="8" />
            <path d="M24 6V42M6 24H42" stroke="#C8102E" strokeWidth="4.5" />
          </g>
        </svg>
      );
    case "hindi":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <defs>
            <clipPath id="inCircleSkill">
              <circle cx="24" cy="24" r="18" />
            </clipPath>
          </defs>
          <g clipPath="url(#inCircleSkill)">
            <rect x="6" y="6" width="36" height="12" fill="#FF9933" />
            <rect x="6" y="18" width="36" height="12" fill="#FFFFFF" />
            <rect x="6" y="30" width="36" height="12" fill="#138808" />
            <circle cx="24" cy="24" r="4.2" fill="none" stroke="#000080" strokeWidth="1.4" />
            <circle cx="24" cy="24" r="1" fill="#000080" />
          </g>
        </svg>
      );
    case "cpp":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <polygon fill="#00599C" points="24,5 41,14.8 41,33.2 24,43 7,33.2 7,14.8" />
          <polygon fill="#659AD2" points="24,5 7,14.8 7,33.2 24,24" opacity="0.7" />
          <text x="22" y="30" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="16">
            C
          </text>
          <text x="33" y="27" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="8">
            ++
          </text>
        </svg>
      );
    case "c":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <polygon fill="#6B7280" points="24,5 41,14.8 41,33.2 24,43 7,33.2 7,14.8" />
          <polygon fill="#9CA3AF" points="24,5 7,14.8 7,33.2 24,24" opacity="0.7" />
          <text x="24" y="30" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="17">
            C
          </text>
        </svg>
      );
    case "docker":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="#2496ED">
          <rect x="14" y="18" width="4" height="4" />
          <rect x="19" y="18" width="4" height="4" />
          <rect x="24" y="18" width="4" height="4" />
          <rect x="19" y="13" width="4" height="4" />
          <rect x="24" y="13" width="4" height="4" />
          <path d="M8 24h27c2 0 4-1.5 5-3.5-1.5-.8-3.2-.7-4.5.2C34 25 28 34 17 34c-6 0-9-4.5-9-10z" />
        </svg>
      );
    case "aws":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <rect x="6" y="10" width="36" height="28" rx="6" fill="#232F3E" />
          <text x="24" y="28" textAnchor="middle" fill="#FF9900" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12">
            AWS
          </text>
        </svg>
      );
    case "redis":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="#DC382D">
          <polygon points="24,10 40,17 24,24 8,17" />
          <polygon points="8,24 24,31 40,24 24,27" />
          <polygon points="8,31 24,38 40,31 24,34" />
        </svg>
      );
    case "expressjs":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="18" fill="#1F2937" />
          <text x="24" y="29" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="14">
            EX
          </text>
        </svg>
      );
    case "bootstrap":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <rect x="6" y="6" width="36" height="36" rx="8" fill="#7952B3" />
          <text x="24" y="33" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="24">
            B
          </text>
        </svg>
      );
    case "ibmcloud":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48">
          <path
            d="M14 36h21a8 8 0 0 0 1.4-15.9A11 11 0 0 0 15 17a9 9 0 0 0-1 19Z"
            fill="#0F62FE"
          />
          <text x="24" y="30" textAnchor="middle" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="10.5">
            IBM
          </text>
        </svg>
      );
    case "restapi":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="6" y="10" width="36" height="28" rx="6" fill="#0F766E" />
          <path d="M18 18l-5 6 5 6M30 18l5 6-5 6" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="26" y1="16" x2="22" y2="32" stroke="#99F6E4" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "datascience":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="6" y="6" width="36" height="36" rx="8" fill="#0B132B" />
          <rect x="13" y="26" width="5" height="10" rx="1.5" fill="#10B981" />
          <rect x="21.5" y="20" width="5" height="16" rx="1.5" fill="#38BDF8" />
          <rect x="30" y="13" width="5" height="23" rx="1.5" fill="#818CF8" />
          <path d="M13 21l8-6 11-4" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "ml":
    case "ai":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="18" fill="#4F46E5" />
          <circle cx="16" cy="18" r="2.8" fill="#FFFFFF" />
          <circle cx="16" cy="30" r="2.8" fill="#FFFFFF" />
          <circle cx="32" cy="18" r="2.8" fill="#A5F3FC" />
          <circle cx="32" cy="30" r="2.8" fill="#A5F3FC" />
          <circle cx="24" cy="24" r="3.4" fill="#FDE047" />
          <path d="M18 19l4 4M18 29l4-4M26 23l4-4M26 25l4 4" stroke="#E0E7FF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "deeplearning":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="6" y="6" width="36" height="36" rx="8" fill="#701A75" />
          <circle cx="15" cy="17" r="2.5" fill="#F9A8D4" />
          <circle cx="15" cy="24" r="2.5" fill="#F9A8D4" />
          <circle cx="15" cy="31" r="2.5" fill="#F9A8D4" />
          <circle cx="24" cy="20" r="2.5" fill="#FFFFFF" />
          <circle cx="24" cy="28" r="2.5" fill="#FFFFFF" />
          <circle cx="33" cy="24" r="3" fill="#38BDF8" />
          <path d="M17.5 17L21.5 20M17.5 24L21.5 20M17.5 24L21.5 28M17.5 31L21.5 28M26.5 20L30 24M26.5 28L30 24" stroke="#F5D0FE" strokeWidth="1.6" />
        </svg>
      );
    case "genai":
      return (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="6" y="6" width="36" height="36" rx="8" fill="#1E1B4B" />
          <path
            d="M24 11l2.8 7.8L34.5 21l-7.7 2.8L24 31.5l-2.8-7.7L13.5 21l7.7-2.2L24 11Z"
            fill="#FBBF24"
          />
          <path
            d="M33 27l1.3 3.2L37.5 31.5l-3.2 1.3L33 36l-1.3-3.2L28.5 31.5l3.2-1.3L33 27Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "flask":
    default: {
      const code = name.slice(0, 3).toUpperCase();
      return (
        <div className="w-12 h-12 rounded-full border-2 border-black bg-white flex items-center justify-center font-display font-extrabold text-xs text-black">
          {code}
        </div>
      );
    }
  }
}
