"""Default seeded CMS payload matching Chhayakanta's editorial portfolio."""

DEFAULT_CMS_DATA = {
    "theme_id": "monochrome",
    "logo_letter": "C",
    "hero_greeting": "Hi, I am",
    "hero_name": "Chhayakanta Maharana",
    "hero_subtitle": "Full-Stack & AI/ML Engineer / B.Tech CSE",
    "portrait_url": "/images/chhayakanta-portrait.png",
    "resume_url": "/Chhayakanta_Resume.pdf",
    "email": "chhayakantamaharan@gmail.com",
    "github_url": "https://github.com/Chhayakanta-Maharana",
    "linkedin_url": "https://www.linkedin.com/in/chhayakanta-maharana/",
    "leetcode_url": "https://leetcode.com/u/EnoRtIkHnu/",
    "spotlight_title": "ENGINEERING & AI IMPACT",
    "spotlight_body": (
        "From building encrypted UDP & Go telemetry dashboards on-site at DRDO and "
        "full-stack Django & Next.js portals at WisBees, to validating large-scale LLM "
        "itinerary datasets at IIT Bhubaneswar and securing a Top 5 finish at ViCoDathon "
        "2026, I engineer reliable production systems from end to end."
    ),
    "spotlight_cta": "READ MORE",
    "about_title": "ABOUT ME",
    "about_body": (
        "I am a Computer Science & Engineering undergraduate at Government College of "
        "Engineering, Kalahandi (CGPA: 8.72) with internship experience at WisBees, "
        "DRDO, IIT Bhubaneswar, and Infosys Springboard. I build scalable full-stack "
        "platforms, AI/ML workflows, and real-time telemetry systems."
    ),
    "about_cta": "EXPLORE",
    "pillars": [
        {
            "id": "design",
            "title": "DESIGN",
            "description": (
                "I can design interfaces and web experiences based on your needs and "
                "suggestions. I also craft clean, structured layouts from scratch and "
                "collaborate throughout the entire product cycle."
            ),
            "icon": "design",
        },
        {
            "id": "development",
            "title": "DEVELOPMENT",
            "description": (
                "From Next.js and React frontends to Django, Go, Flask, and PostgreSQL "
                "backends, I engineer fast, full-stack applications and AI/ML pipelines "
                "tailored for real-world scale."
            ),
            "icon": "development",
        },
        {
            "id": "maintenance",
            "title": "MAINTENANCE",
            "description": (
                "I maintain, optimize, and monitor production systems using Docker, Redis, "
                "AWS, and automated telemetry — keeping RAG workflows, APIs, and databases "
                "reliable over time."
            ),
            "icon": "maintenance",
        },
    ],
    "skill_groups": [
        {
            "id": "using-now",
            "heading": "USING NOW:",
            "items": [
                {"id": "python", "name": "PYTHON", "sublabel": "", "icon_key": "python", "image_url": ""},
                {"id": "django", "name": "DJANGO", "sublabel": "", "icon_key": "django", "image_url": ""},
                {"id": "golang", "name": "GOLANG", "sublabel": "", "icon_key": "golang", "image_url": ""},
                {"id": "postgresql", "name": "POSTGRESQL", "sublabel": "", "icon_key": "postgresql", "image_url": ""},
                {"id": "mongodb", "name": "MONGODB", "sublabel": "", "icon_key": "mongodb", "image_url": ""},
                {"id": "react", "name": "REACT", "sublabel": "", "icon_key": "react", "image_url": ""},
                {"id": "nextjs", "name": "NEXT.JS", "sublabel": "", "icon_key": "nextjs", "image_url": ""},
                {"id": "nodejs", "name": "NODE.JS", "sublabel": "", "icon_key": "nodejs", "image_url": ""},
                {"id": "expressjs", "name": "EXPRESS.JS", "sublabel": "", "icon_key": "expressjs", "image_url": ""},
                {"id": "tailwind", "name": "TAILWIND", "sublabel": "", "icon_key": "tailwind", "image_url": ""},
                {"id": "bootstrap", "name": "BOOTSTRAP", "sublabel": "", "icon_key": "bootstrap", "image_url": ""},
                {"id": "aws", "name": "AWS", "sublabel": "", "icon_key": "aws", "image_url": ""},
                {"id": "ibmcloud", "name": "IBM CLOUD", "sublabel": "", "icon_key": "ibmcloud", "image_url": ""},
                {"id": "restapi", "name": "REST APIS", "sublabel": "", "icon_key": "restapi", "image_url": ""},
                {"id": "docker", "name": "DOCKER", "sublabel": "", "icon_key": "docker", "image_url": ""},
                {"id": "javascript", "name": "JAVASCRIPT", "sublabel": "", "icon_key": "javascript", "image_url": ""},
                {"id": "typescript", "name": "TYPESCRIPT", "sublabel": "", "icon_key": "typescript", "image_url": ""},
                {"id": "git", "name": "GIT", "sublabel": "", "icon_key": "git", "image_url": ""},
            ],
        },
        {
            "id": "learning",
            "heading": "LEARNING:",
            "items": [
                {"id": "datascience", "name": "DATA SCIENCE", "sublabel": "", "icon_key": "datascience", "image_url": ""},
                {"id": "ml", "name": "MACHINE LEARNING", "sublabel": "", "icon_key": "ml", "image_url": ""},
                {"id": "deeplearning", "name": "DEEP LEARNING", "sublabel": "", "icon_key": "deeplearning", "image_url": ""},
                {"id": "genai", "name": "GENERATIVE AI", "sublabel": "", "icon_key": "genai", "image_url": ""},
            ],
        },
        {
            "id": "other-skills",
            "heading": "OTHER SKILLS:",
            "items": [
                {"id": "english", "name": "ENGLISH", "sublabel": "C1/C2", "icon_key": "english", "image_url": ""},
                {"id": "hindi", "name": "HINDI / ODIA", "sublabel": "NATIVE", "icon_key": "hindi", "image_url": ""},
                {"id": "cpp", "name": "C++", "sublabel": "", "icon_key": "cpp", "image_url": ""},
                {"id": "c", "name": "C", "sublabel": "", "icon_key": "c", "image_url": ""},
            ],
        },
    ],
    "projects": [
        {
            "key": "telemetry",
            "categories": ["aisystems", "fullstack"],
            "eyebrow": "DRDO DESKTOP APP",
            "metric": "UDP + TCP",
            "title": "DRDO Unified Station & UASS",
            "shortDesc": "Desktop Telemetry & Station Launcher Application",
            "hoverTech": "Python • Go • UDP/TCP • RC4",
            "hoverDesc": (
                "Unified offline desktop application for DRDO PXE Balasore routing telemetry across "
                "AWS, Visibility Sensor, and UASS ground stations."
            ),
            "subtitle": "DRDO PXE BALASORE — DESKTOP TELEMETRY APPLICATION",
            "summary": (
                "Engineered an offline desktop telemetry suite for DRDO PXE Balasore comprising the "
                "DRDO Unified Station Launcher (routing LAN UDP/TCP telemetry to AWS, Visibility Sensor, "
                "and UASS modules) and the UASS Ground Station terminal with operator authentication, "
                "live sensor channels, frame decoder, and trend plots."
            ),
            "highlights": [
                "Built the DRDO Unified Station Launcher decoding LAN UDP/TCP (:9000) frames and routing data to AWS (:6000), VS (:65432), and UASS (:8080).",
                "Delivered the UASS Ground Station desktop app with Operator Authentication Portal, Live Sensor KPI cards, Frame Configuration, and Packet Monitor.",
                "Engineered with RC4 decryption and offline-ready telemetry replay for field research operations.",
            ],
            "tags": ["Python", "Go", "UDP/TCP", "RC4", "Desktop App", "Telemetry"],
            "githubUrl": "https://github.com/Chhayakanta-Maharana/DRDO-Launcher",
            "liveUrl": "",
            "previewType": "telemetry",
            "imageUrl": "/images/projects/telemetry.jpg",
            "galleryImages": [
                "/images/projects/telemetry.jpg",
                "/images/projects/drdo-launcher.jpg",
                "/images/projects/drdo-auth.jpg",
                "/images/projects/drdo-channels.jpg",
            ],
        },
        {
            "key": "admission-agent",
            "categories": ["aisystems", "fullstack"],
            "eyebrow": "RAG & ENTERPRISE AI",
            "metric": "LIVE",
            "title": "College Admission Agent",
            "shortDesc": "IBM watsonx & Granite RAG Assistant",
            "hoverTech": "Next.js • Go • IBM watsonx",
            "hoverDesc": "Document-grounded admission assistant powered by IBM watsonx Orchestrate, IBM Granite, and Vector DB.",
            "subtitle": "APPLIED RAG & ENTERPRISE AI",
            "summary": "Built a RAG-based admission assistant using IBM watsonx Orchestrate, IBM Granite, and Vector DB retrieval for accurate, document-grounded question answering.",
            "highlights": [
                "Integrated IBM watsonx Orchestrate & IBM Granite models with Vector DB retrieval for grounded citations.",
                "Paired a Next.js frontend with a high-throughput Go backend service.",
                "Deployed publicly on Vercel for instant prospective student queries.",
            ],
            "tags": ["Next.js", "Go", "IBM watsonx", "IBM Granite", "Vector DB"],
            "githubUrl": "https://github.com/Chhayakanta-Maharana/college-admission-agent",
            "liveUrl": "https://college-admission-agent.vercel.app/",
            "previewType": "rag",
            "imageUrl": "/images/projects/admission-agent.jpg",
        },
        {
            "key": "wisbees",
            "categories": ["fullstack"],
            "eyebrow": "WISBEES INTERNAL SUITE",
            "metric": "DJANGO + NEXT",
            "title": "WisBees Portals & Buzz",
            "shortDesc": "ops.wisbees.com · fret.wisbees.com · buzz.wisbees.com",
            "hoverTech": "Django • Next.js • NeonDB",
            "hoverDesc": (
                "Internal Operations Command Hub (ops), HR Workforce Dashboard (fret), and Buzz IPO/NFO Forum (buzz)."
            ),
            "subtitle": "WISBEES — INTERNAL TOOLS & COMMUNITY SUITE",
            "summary": (
                "Built WisBees' internal and community tool suite across ops.wisbees.com (Operations Command Hub), "
                "fret.wisbees.com (HR & Workforce Analytics Portal), and buzz.wisbees.com (IPO/NFO & community forum) "
                "using Django, Next.js, and NeonDB."
            ),
            "highlights": [
                "ops.wisbees.com — Operations Command Hub for department managers, task assignment, role scopes, and deliverable reviews.",
                "fret.wisbees.com — HR Dashboard tracking employees, interns, hiring trends, attendance, and leave workflows.",
                "buzz.wisbees.com — Discourse-inspired IPO/NFO & community discussion platform alongside OPSCORD workspace.",
            ],
            "tags": ["Django", "Next.js", "NeonDB", "TypeScript", "Automation"],
            "githubUrl": "https://github.com/Chhayakanta-Maharana/Chhayakanta-OPSCORD",
            "liveUrl": "https://opscord-six.vercel.app",
            "previewType": "wisbees",
            "imageUrl": "/images/projects/wisbees.jpg",
            "galleryImages": [
                "/images/projects/wisbees.jpg",
                "/images/projects/wisbees-fret.jpg",
                "/images/projects/wisbees-buzz.jpg",
            ],
        },
        {
            "id": "erp",
            "key": "erp",
            "categories": ["fullstack"],
            "eyebrow": "GCEK INTERNAL PORTAL",
            "metric": "5 ROLES",
            "title": "GCEK ERP System",
            "shortDesc": "Government College of Engineering, Kalahandi",
            "hoverTech": "React • Node.js • MongoDB",
            "hoverDesc": "Official internal institutional ERP portal for GCEK with role-based dashboards across Students, Faculty, HOD, Dean, and Principal.",
            "subtitle": "GCEK INTERNAL INSTITUTIONAL PORTAL",
            "summary": "Official digital infrastructure for Government College of Engineering, Kalahandi (GCEK), empowering students and faculty with integrated academic workflows and role-based dashboards.",
            "highlights": [
                "Implemented 5-tier role-based dashboards and approval workflows for Students, Faculty, HOD, Dean, and Principal.",
                "Built RESTful APIs and internal campus workflow automation tailored to GCEK academic modules.",
                "Deployed live production institutional portal on Vercel backed by GitHub CI/CD.",
            ],
            "tags": ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
            "githubUrl": "https://github.com/Chhayakanta-Maharana/GCEK-ERP-System",
            "liveUrl": "https://gcek-erp-system.vercel.app/",
            "previewType": "erp",
            "imageUrl": "/images/projects/erp.jpg",
        },
        {
            "key": "ecopack",
            "categories": ["aisystems"],
            "eyebrow": "ML RECOMMENDER",
            "metric": "XGBOOST + RF",
            "title": "EcoPack-AI",
            "shortDesc": "Sustainable Packaging ML Recommender",
            "hoverTech": "React • Flask • PostgreSQL",
            "hoverDesc": "AI-based sustainable packaging recommendation engine combining XGBoost & Random Forest with analytics.",
            "subtitle": "INFOSYS SPRINGBOARD — AI INTERN PROJECT",
            "summary": "Built an AI-based sustainable packaging recommender using React, Flask, PostgreSQL, XGBoost, and Random Forest, including model training and an interactive recommendation analytics dashboard.",
            "highlights": [
                "Trained and evaluated XGBoost and Random Forest models for eco-friendly packaging optimization.",
                "Built Flask inference APIs integrated with PostgreSQL persistence.",
                "Delivered an interactive React analytics dashboard for material comparison.",
            ],
            "tags": ["React", "Flask", "PostgreSQL", "XGBoost", "Random Forest"],
            "githubUrl": "https://github.com/springboardmentor0430s/AI-Powered-Sustainable-Packaging-Recommendation-System-/tree/Chhayakanta_EcoPackAI",
            "liveUrl": "",
            "previewType": "ecopack",
            "imageUrl": "/images/projects/ecopack.jpg",
        },
        {
            "key": "skyguard-ai",
            "categories": ["aisystems", "fullstack"],
            "eyebrow": "SIH PROJECT • AUTO-QC",
            "metric": "EDGE TO CLOUD",
            "title": "SkyGuard AI",
            "shortDesc": "Intelligent AWS Anomaly Detection & Self-Healing",
            "hoverTech": "Go • Python ML • Next.js • ESP32",
            "hoverDesc": (
                "Edge-to-cloud automated meteorological quality control (Auto-QC) detecting, "
                "explaining, and self-healing sensor anomalies."
            ),
            "subtitle": "SMART INDIA HACKATHON (SIH) — PHYSICS + ML TELEMETRY",
            "summary": (
                "Built for Smart India Hackathon (SIH), SkyGuard AI is an industrial-grade edge-to-cloud "
                "automated meteorological quality control (Auto-QC) and anomaly detection system for Automatic "
                "Weather Stations (AWS) — continuously ingesting, validating, flagging, explaining, and "
                "self-healing Temperature, Pressure, and Humidity telemetry streams."
            ),
            "highlights": [
                "Combined Physics-Based meteorological checks with scikit-learn ML anomaly detection to flag sensor drift, spikes, and stuck readings.",
                "Engineered high-frequency UDP/TCP telemetry ingestion in Go (1.22+) paired with Python ML models and SQLite persistence.",
                "Built an ESP32 Edge AI pipeline and Next.js/React monitoring dashboard supporting explainable alerts and automated self-healing.",
            ],
            "tags": ["Go", "Python", "Next.js", "ESP32", "scikit-learn", "SQLite"],
            "githubUrl": "https://github.com/Chhayakanta-Maharana/AWS_SkyGuard_Station",
            "liveUrl": "",
            "previewType": "image",
            "imageUrl": "/images/projects/skyguard.jpg",
        },
        {
            "key": "ecoestate",
            "categories": ["fullstack", "aisystems"],
            "eyebrow": "BPUT HACKATHON • PS04",
            "metric": "3D TWIN + EDGE AI",
            "title": "EcoEstate India",
            "shortDesc": "Autonomous Edge IoT & 3D Spatial Campus Twin",
            "hoverTech": "Next.js • Django • YOLOv8 • SHAP",
            "hoverDesc": (
                "Smart campus energy, AQI, pump health, waste logistics, and YOLOv8 parking platform "
                "with 3D Digital Twin & TreeSHAP XAI."
            ),
            "subtitle": "BPUT HACKATHON 2026 (PS04) — SMART CAMPUS INTELLIGENCE",
            "summary": (
                "Built during BPUT Hackathon 2026 (Problem Statement PS04, Team Arcade), EcoEstate India "
                "is an autonomous Edge IoT and 3D Spatial Digital Twin solving institutional HVAC/electrical "
                "wastage, campus AQI monitoring, pump diagnostics, and optical parking management."
            ),
            "highlights": [
                "Built a 3D Spatial Digital Twin web portal paired with Django REST Framework and Hybrid Dual-DB synchronization.",
                "Deployed real-time YOLOv8 ONNX parking detection, TreeSHAP XAI root-cause diagnostics, and thermal load forecasting.",
                "Engineered dual-channel telemetry ingestion over LAN TCP/UDP sockets (:5000 / :5005) and Wi-Fi REST endpoints.",
            ],
            "tags": ["Next.js", "TypeScript", "Django", "YOLOv8 ONNX", "TreeSHAP", "IoT"],
            "githubUrl": "https://github.com/Chhayakanta-Maharana/EcoEstate",
            "liveUrl": "https://eco-estate-delta.vercel.app/",
            "previewType": "image",
            "imageUrl": "/images/projects/ecoestate.jpg",
        },
    ],
    "experiences": [
        {
            "id": "wisbees",
            "role": "IT Intern – Web & Automation Developer",
            "period": "August 2026 – November 2026",
            "company": "WisBees (Remote)",
            "description": (
                "Contributed to Buzz, a large-scale community platform inspired by Discourse, "
                "and an IPO/NFO investment platform inspired by Groww and Zerodha. Developed "
                "internal Operations Portal and Fret Portal using Django, Next.js, and NeonDB."
            ),
        },
        {
            "id": "drdo",
            "role": "Research Intern",
            "period": "June 2026 – July 2026",
            "company": "Defence Research and Development Organisation (DRDO) (On-Site)",
            "description": (
                "Built an offline Upper Air Sounding Monitoring Dashboard with encrypted UDP "
                "telemetry using Python, RC4, and Go, integrated with a Next.js real-time "
                "visualization interface."
            ),
        },
        {
            "id": "iitbbs",
            "role": "AI Intern",
            "period": "December 2025 – February 2026",
            "company": "IIT Bhubaneswar (Remote)",
            "description": (
                "Validated and corrected large-scale JSONL datasets for AI-powered 3-day and "
                "5-day itinerary generation workflows, supporting the TripCraft and TripTide "
                "research projects."
            ),
        },
        {
            "id": "infosys",
            "role": "AI Intern",
            "period": "November 2025 – January 2026",
            "company": "Infosys Springboard (Remote)",
            "description": (
                "Built an AI-based sustainable packaging recommender using React, Flask, "
                "PostgreSQL, XGBoost, and Random Forest, including model development and an "
                "interactive recommendation dashboard."
            ),
        },
    ],
    "hackathons": [
        {
            "id": "vicodathon",
            "title": "ViCoDathon 2026 – Top 5 Position",
            "event": "AB Talks – India's AI Vibe Coding Hackathon",
            "badge": "Top 5 Nationwide",
            "date": "August 14, 2026",
            "description": (
                "Secured a Top 5 Position nationwide by building ABTalks (60-Day Engine) — helping "
                "developers build in public, prove daily progress on GitHub, track active streaks, and verify submissions."
            ),
            "image_url": "/images/hackathons/abtalks.jpg",
            "link_url": "https://ab-talks-seven.vercel.app/",
            "link_label": "LIVE DEMO — ABTALKS",
            "github_url": "https://github.com/Chhayakanta-Maharana/ABTalks",
        },
        {
            "id": "bput-ecoestate",
            "title": "EcoEstate India – Smart Campus Intelligence",
            "event": "BPUT Hackathon 2026 (PS04) • Team Arcade",
            "badge": "BPUT Hackathon",
            "date": "October 2026",
            "description": (
                "Built an autonomous Edge IoT & 3D Spatial Digital Twin tackling institutional energy "
                "wastage and campus automation — uniting YOLOv8 ONNX parking vision, TreeSHAP XAI diagnostics, "
                "and real-time TCP/UDP telemetry."
            ),
            "image_url": "/images/hackathons/ecoestate.jpg",
            "link_url": "https://eco-estate-delta.vercel.app/",
            "link_label": "LIVE DEMO — ECOESTATE",
            "github_url": "https://github.com/Chhayakanta-Maharana/EcoEstate",
        },
    ],
    "custom_sections": [],
    "contact_title": "CONTACT",
    "contact_intro": (
        "Have a software engineering opportunity, research collaboration, or project idea? "
        "Send a message directly below or email me at"
    ),
}
