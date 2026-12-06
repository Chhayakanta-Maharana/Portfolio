"""Management command to seed Chhayakanta Maharana's 3D Konoha Portfolio database."""
from django.core.management.base import BaseCommand
from portfolio.cms_defaults import DEFAULT_CMS_DATA
from portfolio.models import (
    Achievement,
    AdminAccount,
    Building,
    Experience,
    PortfolioCMS,
    Profile,
    Project,
    SkillCategory,
    TownNPC,
)


class Command(BaseCommand):
    """Idempotently populate profile, buildings, projects, internships, skills, and NPCs."""

    help = "Seeds the Konoha Japanese Town Portfolio database from resume and GitHub data."

    def handle(self, *args, **options):
        Profile.objects.all().delete()
        Building.objects.all().delete()
        SkillCategory.objects.all().delete()
        TownNPC.objects.all().delete()

        Profile.objects.create(
            name="Chhayakanta Maharana",
            handle="Chhayakanta-Maharana",
            title="Full-Stack Developer & AI/ML Engineer",
            tagline="Building scalable Next.js, Django, Go & AI-powered systems — Welcome to my Konoha Portfolio",
            location="Odisha, India",
            email="chhayakantamaharan@gmail.com",
            phone="8260770510",
            summary=(
                "Computer Science undergraduate with internship experience at WisBees, DRDO, "
                "IIT Bhubaneswar, and Infosys Springboard. Skilled in AI/ML and full-stack development, "
                "with hands-on experience in Python, Go, React.js, Next.js, Django, Docker, Redis, and PostgreSQL."
            ),
            university="Government College of Engineering, Kalahandi (Bhawanipatna, Odisha)",
            degree="B.Tech. in Computer Science and Engineering",
            cgpa="8.72",
            graduation_period="Sept 2023 – June 2027",
            github_url="https://github.com/Chhayakanta-Maharana",
            linkedin_url="https://www.linkedin.com/in/chhayakanta-maharana/",
            leetcode_url="https://leetcode.com/u/EnoRtIkHnu/",
        )

        # 1. Ichiraku Ramen House — WisBees Internship & Full-Stack Portals
        ichiraku = Building.objects.create(
            slug="ichiraku-ramen",
            name="Ichiraku Full-Stack Ramen",
            japanese_name="一楽ラーメン開発処",
            district="South Market Street",
            category="ramen_shop",
            subtitle="WisBees Internship • Django, Next.js & Production Portals",
            description=(
                "Step inside Konoha's iconic ramen counter where warm broth meets high-scale web engineering. "
                "Explore Chhayakanta's IT Internship at WisBees, community platforms, and real-time operations portals."
            ),
            interior_theme="warm_ramen",
            npc_name="Chef Teuchi-Dev",
            npc_role="Master of Full-Stack Craft",
            npc_greeting="Irasshaimase! Pull up a stool and inspect the Django & Next.js portals forged at WisBees!",
            accent_color="#f97316",
            icon_name="utensils",
            position_x=-1.8,
            position_y=1.1,
            position_z=5.2,
            door_x=-1.5,
            door_z=3.6,
            camera_x=-1.5,
            camera_y=3.0,
            camera_z=1.5,
            order=1,
        )

        Experience.objects.create(
            building=ichiraku,
            company="WisBees",
            role="IT Intern – Web & Automation Developer",
            period="August 2026 – November 2026",
            location_type="Remote",
            summary=(
                "Engineered large-scale community, fintech investment, and internal operations portals "
                "using Django, Next.js, and NeonDB."
            ),
            highlights=[
                "Contributed to Buzz, a large-scale community platform inspired by Discourse, and an IPO/NFO investment platform inspired by Groww and Zerodha.",
                "Developed company portals, including the Operations Portal and Fret Portal, using Django, Next.js, and NeonDB.",
            ],
            tech_stack=["Django", "Next.js", "NeonDB", "Python", "TypeScript", "Automation"],
            links=[
                {"label": "GitHub Profile", "url": "https://github.com/Chhayakanta-Maharana"},
                {"label": "LinkedIn", "url": "https://www.linkedin.com/in/chhayakanta-maharana/"},
            ],
            order=1,
        )

        Project.objects.create(
            building=ichiraku,
            title="OPSCORD — Operations & Collaboration Hub",
            period="2026",
            category="Full-Stack Portal",
            summary="A modern operations coordination workspace built for fast team workflows and live deployment.",
            highlights=[
                "Built responsive operational dashboards and collaborative team workflows.",
                "Deployed live on Vercel with rapid task & coordination tracking.",
            ],
            tech_stack=["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
            github_url="https://github.com/Chhayakanta-Maharana/Chhayakanta-OPSCORD",
            live_url="https://opscord-six.vercel.app",
            featured=True,
            order=1,
        )

        Project.objects.create(
            building=ichiraku,
            title="ABTalks — Community & Hackathon Hub",
            period="2026",
            category="Web Platform",
            summary="Interactive TypeScript web application powering community discussions and hackathon workflows.",
            highlights=[
                "Designed sleek community interaction flows and event-driven UI.",
                "Connected to live Vercel deployment with TypeScript end-to-end.",
            ],
            tech_stack=["TypeScript", "Next.js", "React.js", "Tailwind CSS"],
            github_url="https://github.com/Chhayakanta-Maharana/ABTalks",
            live_url="https://ab-talks-seven.vercel.app",
            featured=False,
            order=2,
        )

        # 2. DRDO SkyGuard Telemetry Lab
        drdo_lab = Building.objects.create(
            slug="drdo-telemetry-lab",
            name="SkyGuard Telemetry Lab",
            japanese_name="防衛テレメトリ研究所",
            district="Southeast Science Quarter",
            category="research_lab",
            subtitle="DRDO Research Internship • Encrypted UDP, Go & Next.js",
            description=(
                "An armored Konoha research facility housing Chhayakanta's on-site DRDO defense telemetry work "
                "and multi-threaded atmospheric monitoring systems."
            ),
            interior_theme="cyber_telemetry",
            npc_name="Researcher Shikamaru",
            npc_role="Lead Telemetry Tactician",
            npc_greeting="Welcome to the Telemetry Lab. Every packet here is RC4-encrypted and routed at sub-millisecond speed.",
            accent_color="#06b6d4",
            icon_name="radar",
            position_x=5.2,
            position_y=1.1,
            position_z=5.0,
            door_x=4.2,
            door_z=3.6,
            camera_x=3.5,
            camera_y=3.2,
            camera_z=1.5,
            order=2,
        )

        Experience.objects.create(
            building=drdo_lab,
            company="Defence Research and Development Organisation (DRDO)",
            role="Research Intern",
            period="June 2026 – July 2026",
            location_type="On-Site",
            summary=(
                "Built an offline Upper Air Sounding Monitoring Dashboard with encrypted UDP telemetry "
                "and real-time visualization."
            ),
            highlights=[
                "Built an offline Upper Air Sounding Monitoring Dashboard with encrypted UDP telemetry using Python, RC4, and Go, integrated with a Next.js real-time visualization interface.",
            ],
            tech_stack=["Python", "Go", "Next.js", "UDP", "RC4 Encryption", "Real-Time Telemetry"],
            links=[
                {
                    "label": "AWS SkyGuard Station Repo",
                    "url": "https://github.com/Chhayakanta-Maharana/AWS_SkyGuard_Station",
                }
            ],
            order=1,
        )

        Project.objects.create(
            building=drdo_lab,
            title="Real-Time Upper Air Telemetry Dashboard",
            period="July 2026",
            category="Systems & Telemetry",
            summary=(
                "Secure, multi-threaded UDP receiver decoding encrypted binary telemetry with a Go engine "
                "and Next.js live atmospheric profile visualization."
            ),
            highlights=[
                "Developed a secure, multi-threaded UDP receiver to decode encrypted binary telemetry and route data to independent subsystem processes.",
                "Built a Next.js dashboard with a Go telemetry engine for live atmospheric data visualization and weather-profile mapping.",
            ],
            tech_stack=["Python", "Go", "Next.js", "UDP", "RC4"],
            github_url="https://github.com/Chhayakanta-Maharana/AWS_SkyGuard_Station",
            live_url="",
            featured=True,
            order=1,
        )

        # 3. Konoha Ninja Academy — Education, College ERP & Admission Agent
        academy = Building.objects.create(
            slug="academy-erp-hall",
            name="Konoha Ninja Academy",
            japanese_name="木ノ葉学園・管理棟",
            district="Central West Avenue",
            category="academy",
            subtitle="B.Tech CSE (8.72 CGPA) • RAG Admission Agent & College ERP",
            description=(
                "The academic heart of the village! Inspect Chhayakanta's B.Tech Computer Science journey at GCEK "
                "alongside his AI Admission Agent and full-stack College ERP platforms."
            ),
            interior_theme="academy_wood",
            npc_name="Sensei Iruka",
            npc_role="Academy Dean & Systems Mentor",
            npc_greeting="Welcome to the Academy! Here we train the next generation of RAG agents and full-stack campus systems.",
            accent_color="#10b981",
            icon_name="graduation-cap",
            position_x=-3.5,
            position_y=1.2,
            position_z=-1.5,
            door_x=-1.2,
            door_z=-1.5,
            camera_x=-0.5,
            camera_y=3.2,
            camera_z=-1.5,
            order=3,
        )

        Project.objects.create(
            building=academy,
            title="College Admission Agent",
            period="May 2026",
            category="RAG & Enterprise AI",
            summary=(
                "A RAG-based admission assistant powered by IBM watsonx Orchestrate, IBM Granite, and Vector DB "
                "retrieval for document-grounded question answering."
            ),
            highlights=[
                "Built a RAG-based admission assistant using IBM watsonx Orchestrate, IBM Granite, and Vector DB retrieval for document-grounded question answering.",
                "Paired a Next.js interactive interface with a Go backend for responsive streaming answers.",
            ],
            tech_stack=["Next.js", "Go", "IBM watsonx", "IBM Granite", "Vector DB"],
            github_url="https://github.com/Chhayakanta-Maharana/college-admission-agent",
            live_url="https://college-admission-agent.vercel.app/",
            featured=True,
            order=1,
        )

        Project.objects.create(
            building=academy,
            title="College ERP Management System",
            period="Mar 2026",
            category="Full-Stack MERN",
            summary=(
                "MERN-based ERP platform with role-based dashboards and academic workflows for Students, "
                "Faculty, HOD, Dean, and Principal."
            ),
            highlights=[
                "Developed a MERN-based ERP with role-based dashboards and academic workflows for Students, Faculty, HOD, Dean, and Principal.",
                "Clean separation of frontend & backend REST services with MongoDB persistence.",
            ],
            tech_stack=["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
            github_url="https://github.com/Chhayakanta-Maharana/TechEcosystem-frontend",
            live_url="",
            featured=True,
            order=2,
        )

        Project.objects.create(
            building=academy,
            title="College Discovery Platform",
            period="2026",
            category="Web Application",
            summary="Interactive platform helping students discover, compare, and explore colleges effortlessly.",
            highlights=[
                "Built intuitive search and comparison views for prospective students.",
                "Deployed live on Vercel for instant public access.",
            ],
            tech_stack=["JavaScript", "React.js", "Tailwind CSS"],
            github_url="https://github.com/Chhayakanta-Maharana/college-discovery-platform",
            live_url="https://college-discovery-platform-lemon.vercel.app",
            featured=False,
            order=3,
        )

        Achievement.objects.create(
            building=academy,
            title="B.Tech. in Computer Science & Engineering",
            organization="Government College of Engineering, Kalahandi (Bhawanipatna, Odisha)",
            date="Sept 2023 – June 2027",
            badge="CGPA: 8.72",
            description="Pursuing Bachelor of Technology in CSE with strong focus on AI/ML, distributed telemetry, and full-stack software engineering.",
            order=1,
        )

        # 4. Matcha AI & ML Tea Sanctuary — IIT Bhubaneswar, Infosys Springboard & ML Projects
        ai_sanctuary = Building.objects.create(
            slug="ai-teahouse",
            name="Matcha AI & ML Sanctuary",
            japanese_name="抹茶AI・機械学習茶屋",
            district="Northeast Garden District",
            category="ai_sanctuary",
            subtitle="IIT Bhubaneswar & Infosys Springboard • AI/ML, XGBoost & Datasets",
            description=(
                "A serene Japanese tea house where machine learning models, large-scale JSONL itinerary datasets, "
                "and sustainable AI recommenders are brewed to perfection."
            ),
            interior_theme="matcha_zen",
            npc_name="Master Kakashi-AI",
            npc_role="Sensei of Machine Learning",
            npc_greeting="Take a sip of ceremonial matcha and explore Chhayakanta's AI internships at IIT Bhubaneswar & Infosys Springboard.",
            accent_color="#84cc16",
            icon_name="brain",
            position_x=5.2,
            position_y=1.1,
            position_z=-5.2,
            door_x=3.2,
            door_z=-4.8,
            camera_x=1.8,
            camera_y=3.0,
            camera_z=-4.8,
            order=4,
        )

        Experience.objects.create(
            building=ai_sanctuary,
            company="IIT Bhubaneswar",
            role="AI Intern",
            period="December 2025 – February 2026",
            location_type="Remote",
            summary=(
                "Validated and corrected large-scale JSONL datasets for AI-powered 3-day and 5-day itinerary "
                "generation workflows, supporting TripCraft and TripTide research projects."
            ),
            highlights=[
                "Validated and corrected large-scale JSONL datasets for AI-powered 3-day and 5-day itinerary generation workflows, supporting the TripCraft and TripTide research projects.",
            ],
            tech_stack=["Python", "JSONL", "LLM Workflows", "Data Validation", "AI Research"],
            links=[
                {"label": "GitHub Profile", "url": "https://github.com/Chhayakanta-Maharana"},
            ],
            order=1,
        )

        Experience.objects.create(
            building=ai_sanctuary,
            company="Infosys Springboard",
            role="AI Intern",
            period="November 2025 – January 2026",
            location_type="Remote",
            summary=(
                "Built an AI-based sustainable packaging recommender using React, Flask, PostgreSQL, "
                "XGBoost, and Random Forest."
            ),
            highlights=[
                "Built an AI-based sustainable packaging recommender using React, Flask, PostgreSQL, XGBoost, and Random Forest, including model development and an interactive recommendation dashboard.",
            ],
            tech_stack=["React", "Flask", "PostgreSQL", "XGBoost", "Random Forest"],
            links=[
                {
                    "label": "EcoPack-AI GitHub",
                    "url": "https://github.com/springboardmentor0430s/AI-Powered-Sustainable-Packaging-Recommendation-System-/tree/Chhayakanta_EcoPackAI",
                }
            ],
            order=2,
        )

        Project.objects.create(
            building=ai_sanctuary,
            title="EcoPack-AI — Sustainable Packaging Recommender",
            period="Jan 2026",
            category="Machine Learning & Full-Stack",
            summary=(
                "Sustainable packaging recommendation system combining XGBoost & Random Forest ML predictions "
                "with PostgreSQL storage and an interactive analytics dashboard."
            ),
            highlights=[
                "Created a sustainable packaging recommendation system with ML predictions, PostgreSQL integration, and an analytics dashboard.",
            ],
            tech_stack=["React", "PostgreSQL", "Flask", "XGBoost", "Random Forest"],
            github_url="https://github.com/springboardmentor0430s/AI-Powered-Sustainable-Packaging-Recommendation-System-/tree/Chhayakanta_EcoPackAI",
            live_url="",
            featured=True,
            order=1,
        )

        Project.objects.create(
            building=ai_sanctuary,
            title="Veritas — AI Intelligence Suite",
            period="2026",
            category="AI / Data Science",
            summary="Experimental AI & verification workflow combining Jupyter modeling with a deployed Vercel web app.",
            highlights=[
                "Developed ML notebooks paired with a live interactive web frontend.",
            ],
            tech_stack=["Python", "Jupyter", "Machine Learning", "Vercel"],
            github_url="https://github.com/Chhayakanta-Maharana/Veritas",
            live_url="https://veritas-one-omega.vercel.app",
            featured=False,
            order=2,
        )

        Project.objects.create(
            building=ai_sanctuary,
            title="Amazon ML Challenge Solution",
            period="2025–2026",
            category="Competitive ML",
            summary="Python machine learning pipeline engineered for feature extraction, training, and evaluation.",
            highlights=[
                "Implemented end-to-end data preprocessing and predictive modeling in Python.",
            ],
            tech_stack=["Python", "Machine Learning", "Model Evaluation"],
            github_url="https://github.com/Chhayakanta-Maharana/Amazon-ML-Challenge",
            live_url="",
            featured=False,
            order=3,
        )

        # 5. Reframe Craft & Media Store — Open-Source Creative & Web Apps
        reframe_store = Building.objects.create(
            slug="reframe-studio",
            name="Reframe Craft & Media Shop",
            japanese_name="映像・ウェブ工房",
            district="Southwest Artisan Row",
            category="tech_store",
            subtitle="Open-Source Studio • Browser Video Editor, EcoEstate & 100 Web Apps",
            description=(
                "A bustling Konoha artisan storefront showcasing Chhayakanta's open-source browser tools, "
                "TypeScript web apps, and frontend craftsmanship."
            ),
            interior_theme="artisan_indigo",
            npc_name="Artisan Tenten",
            npc_role="Keeper of Web Tools",
            npc_greeting="Check out these handcrafted open-source tools — including a video editor that runs 100% in your browser!",
            accent_color="#8b5cf6",
            icon_name="clapperboard",
            position_x=-6.0,
            position_y=1.1,
            position_z=5.0,
            door_x=-4.5,
            door_z=3.6,
            camera_x=-4.5,
            camera_y=3.0,
            camera_z=1.2,
            order=5,
        )

        Project.objects.create(
            building=reframe_store,
            title="Reframe — Browser Video Editor",
            period="2026",
            category="Open-Source Web Tool",
            summary="Free, open-source video editor that runs entirely in your browser. No login, no uploads, no ads.",
            highlights=[
                "Client-side browser video editing with instant timeline manipulation and zero server uploads.",
                "Live web deployment ready for creators everywhere.",
            ],
            tech_stack=["Web Media APIs", "TypeScript", "Next.js", "Browser Runtime"],
            github_url="https://github.com/Chhayakanta-Maharana/Chhayakanta-reframe",
            live_url="https://reframe-lilac.vercel.app/",
            featured=True,
            order=1,
        )

        Project.objects.create(
            building=reframe_store,
            title="EcoEstate — Smart Sustainable Real Estate",
            period="2026",
            category="TypeScript Web App",
            summary="Modern TypeScript property platform focused on eco-conscious estates and clean UI.",
            highlights=[
                "Built responsive property discovery interface with TypeScript and deployed on Vercel.",
            ],
            tech_stack=["TypeScript", "React.js", "Tailwind CSS"],
            github_url="https://github.com/Chhayakanta-Maharana/EcoEstate",
            live_url="https://eco-estate-delta.vercel.app",
            featured=False,
            order=2,
        )

        Project.objects.create(
            building=reframe_store,
            title="100 Days 100 Web Projects",
            period="2025",
            category="Frontend Mastery",
            summary="A curated repository of 100 progressive web applications built with HTML, CSS, and JavaScript.",
            highlights=[
                "Demonstrates consistent daily shipping across UI interactions, games, and web utilities.",
            ],
            tech_stack=["HTML5", "CSS3", "JavaScript"],
            github_url="https://github.com/Chhayakanta-Maharana/Chhayakanta-Maharana-100_days_100_web_project",
            live_url="https://100-days-100-web-project.vercel.app/",
            featured=False,
            order=3,
        )

        # 6. Hokage Operations & Skills Tower
        hokage_tower = Building.objects.create(
            slug="hokage-guild",
            name="Hokage Tech Armory",
            japanese_name="火影技術ギルド",
            district="Central Plaza",
            category="guild_hall",
            subtitle="Technical Skills Scroll • Languages, Frameworks, Cloud & AI",
            description=(
                "The central command tower of the village holding Chhayakanta's complete engineering arsenal: "
                "languages, frameworks, databases, cloud DevOps, and AI/ML capabilities."
            ),
            interior_theme="crimson_guild",
            npc_name="Commander Tsunade-Ops",
            npc_role="Chief Architect",
            npc_greeting="Every shinobi needs sharp tools. Inspect Chhayakanta's full-stack and AI/ML arsenal inside!",
            accent_color="#ef4444",
            icon_name="cpu",
            position_x=0.0,
            position_y=1.3,
            position_z=-5.2,
            door_x=0.5,
            door_z=-3.5,
            camera_x=0.5,
            camera_y=3.4,
            camera_z=-1.2,
            order=6,
        )

        Project.objects.create(
            building=hokage_tower,
            title="HBplus-Workspace",
            period="2026",
            category="TypeScript Workspace",
            summary="Collaborative workspace architecture built with modern TypeScript patterns.",
            highlights=[
                "Modular TypeScript workspace architecture for rapid product iteration.",
            ],
            tech_stack=["TypeScript", "Next.js", "REST APIs"],
            github_url="https://github.com/Chhayakanta-Maharana/HBplus-Workspace",
            live_url="",
            featured=False,
            order=1,
        )

        Project.objects.create(
            building=hokage_tower,
            title="TechEcosystem Backend & APIs",
            period="2026",
            category="Backend Architecture",
            summary="RESTful Node.js & Express backend powering multi-role academic and organizational ecosystems.",
            highlights=[
                "Role-based access control, modular controllers, and persistent database schemas.",
            ],
            tech_stack=["Node.js", "Express.js", "MongoDB", "REST APIs"],
            github_url="https://github.com/Chhayakanta-Maharana/TechEcosystem-backend",
            live_url="",
            featured=False,
            order=2,
        )

        # 7. Hokage Monument & Shrine of Honors (Awards + Resume + Contact)
        honors_shrine = Building.objects.create(
            slug="honors-shrine",
            name="Hokage Shrine of Honors",
            japanese_name="火影岩・栄誉神社",
            district="Northern Hokage Overlook",
            category="monument",
            subtitle="ViCoDathon Top 5 Award • Resume Scroll & Contact Shrine",
            description=(
                "Beneath the carved Hokage Rock overlooking the entire town stands the Shrine of Honors — "
                "celebrating national hackathon recognition, Chhayakanta's resume, and direct contact."
            ),
            interior_theme="gold_shrine",
            npc_name="Guardian Jiraiya",
            npc_role="Keeper of Scrolls & Honors",
            npc_greeting="You reached the Hokage Overlook! Read the ViCoDathon Top 5 scroll or send a direct message to Chhayakanta.",
            accent_color="#eab308",
            icon_name="trophy",
            position_x=1.5,
            position_y=1.8,
            position_z=-15.5,
            door_x=1.5,
            door_z=-12.5,
            camera_x=1.5,
            camera_y=4.2,
            camera_z=-9.5,
            order=7,
        )

        Achievement.objects.create(
            building=honors_shrine,
            title="ViCoDathon 2026 – Top 5 Position",
            organization="AB Talks – India's AI Vibe Coding Hackathon",
            date="August 14, 2026",
            badge="Top 5 Nationwide",
            description=(
                "Secured a Top 5 Position in India's AI Vibe Coding Hackathon, demonstrating innovation, "
                "technical excellence, creativity, and problem-solving skills through AI-powered development."
            ),
            order=1,
        )

        # 8. East Merchant Guild — Collaboration, Social Links & Profiles
        merchant_guild = Building.objects.create(
            slug="merchant-plaza",
            name="Shinobi Connect Tea & Guild",
            japanese_name="忍連携茶館",
            district="East Avenue",
            category="guild_hall",
            subtitle="GitHub, LinkedIn, LeetCode & Open-Source Collaboration",
            description=(
                "The eastern town guild hall connecting visitors directly to Chhayakanta's GitHub repositories, "
                "LinkedIn network, LeetCode profile, and open-source collaboration goals."
            ),
            interior_theme="sunset_guild",
            npc_name="Envoy Hinata",
            npc_role="Community & Collaboration Guide",
            npc_greeting="Looking to collaborate on Full-Stack, Django, MERN, or AI/ML? All social links and profiles are right here!",
            accent_color="#ec4899",
            icon_name="compass",
            position_x=5.4,
            position_y=1.1,
            position_z=0.5,
            door_x=3.2,
            door_z=0.5,
            camera_x=1.2,
            camera_y=3.0,
            camera_z=0.5,
            order=8,
        )

        # Skill Categories (exact from resume)
        SkillCategory.objects.create(
            name="Languages",
            japanese_label="言語 (Languages)",
            skills=["Python", "C++", "C", "JavaScript", "SQL", "TypeScript", "Go"],
            order=1,
        )
        SkillCategory.objects.create(
            name="Frameworks",
            japanese_label="フレームワーク (Frameworks)",
            skills=["React.js", "Next.js", "Node.js", "Express.js", "Django", "Flask", "Tailwind CSS"],
            order=2,
        )
        SkillCategory.objects.create(
            name="Databases & Cloud Tools",
            japanese_label="基盤・ツール (Infra & DB)",
            skills=["PostgreSQL", "MongoDB", "Redis", "Docker", "Git", "GitHub", "AWS", "NeonDB"],
            order=3,
        )
        SkillCategory.objects.create(
            name="Core AI & Engineering",
            japanese_label="専門技術 (Core Skills)",
            skills=[
                "Machine Learning",
                "Deep Learning",
                "REST APIs",
                "Model Training & Evaluation",
                "IBM watsonx",
                "XGBoost & Random Forest",
                "UDP / RC4 Telemetry",
            ],
            order=4,
        )

        # 6 Clickable 3D Townspeople ("Persons") — each click moves them in a DIFFERENT direction toward a shop/building!
        TownNPC.objects.create(
            slug="naruto-guide",
            name="Kenji (Ramen & Ops Guide)",
            japanese_title="健二 • 街案内人",
            role="Town Explorer",
            outfit_color="#f97316",
            accent_color="#1e293b",
            hair_color="#facc15",
            start_x=0.2,
            start_z=2.2,
            patrol_routes=[
                {
                    "building_slug": "ichiraku-ramen",
                    "building_name": "Ichiraku Full-Stack Ramen",
                    "direction_hint": "Heading South-West to Ichiraku Ramen (WisBees Internship)!",
                    "dialogue": "Follow me to Ichiraku Ramen! I'll show you the WisBees Django & Next.js portals!",
                    "path": [[0.2, 2.2], [0.2, 3.6], [-1.5, 3.6]],
                },
                {
                    "building_slug": "drdo-telemetry-lab",
                    "building_name": "SkyGuard Telemetry Lab",
                    "direction_hint": "Heading East to DRDO SkyGuard Telemetry Lab!",
                    "dialogue": "Let's head east to the DRDO Telemetry Lab — encrypted UDP & Go streams await!",
                    "path": [[-1.5, 3.6], [1.5, 3.6], [4.2, 3.6]],
                },
                {
                    "building_slug": "reframe-studio",
                    "building_name": "Reframe Craft & Media Shop",
                    "direction_hint": "Heading West down Market Street to Reframe Studio!",
                    "dialogue": "Crossing the market street to the Reframe Video Editor & 100 Web Projects shop!",
                    "path": [[4.2, 3.6], [0.2, 3.6], [-4.5, 3.6]],
                },
            ],
            order=1,
        )

        TownNPC.objects.create(
            slug="sakura-scholar",
            name="Aoi (Academy Scholar)",
            japanese_title="葵 • 学園研究員",
            role="AI & Campus Guide",
            outfit_color="#ec4899",
            accent_color="#fdf2f8",
            hair_color="#f472b6",
            start_x=-0.5,
            start_z=-0.2,
            patrol_routes=[
                {
                    "building_slug": "academy-erp-hall",
                    "building_name": "Konoha Ninja Academy",
                    "direction_hint": "Walking West into Konoha Ninja Academy (RAG & ERP)!",
                    "dialogue": "Come inside the Academy to test the IBM watsonx Admission Agent & College ERP!",
                    "path": [[-0.5, -0.2], [-0.5, -1.5], [-1.2, -1.5]],
                },
                {
                    "building_slug": "ai-teahouse",
                    "building_name": "Matcha AI & ML Sanctuary",
                    "direction_hint": "Strolling North-East to the Matcha AI Tea Sanctuary!",
                    "dialogue": "Walking up to the Matcha AI Teahouse — IIT Bhubaneswar & Infosys Springboard projects!",
                    "path": [[-1.2, -1.5], [1.2, -1.5], [1.2, -4.8], [3.2, -4.8]],
                },
                {
                    "building_slug": "honors-shrine",
                    "building_name": "Hokage Shrine of Honors",
                    "direction_hint": "Climbing North toward Hokage Rock & Shrine of Honors!",
                    "dialogue": "Heading up the grand avenue toward Hokage Rock for the ViCoDathon Top 5 award!",
                    "path": [[3.2, -4.8], [1.5, -4.8], [1.5, -12.5]],
                },
            ],
            order=2,
        )

        TownNPC.objects.create(
            slug="shika-engineer",
            name="Ren (Telemetry Tactician)",
            japanese_title="蓮 • 通信技師",
            role="Systems Engineer",
            outfit_color="#06b6d4",
            accent_color="#0f172a",
            hair_color="#1e293b",
            start_x=2.2,
            start_z=2.4,
            patrol_routes=[
                {
                    "building_slug": "drdo-telemetry-lab",
                    "building_name": "SkyGuard Telemetry Lab",
                    "direction_hint": "Moving South-East to SkyGuard Telemetry Lab!",
                    "dialogue": "Troublesome... wait no, this DRDO Upper Air Telemetry dashboard is awesome. Follow me!",
                    "path": [[2.2, 2.4], [2.2, 3.6], [4.2, 3.6]],
                },
                {
                    "building_slug": "merchant-plaza",
                    "building_name": "Shinobi Connect Tea & Guild",
                    "direction_hint": "Heading North to East Avenue Guild!",
                    "dialogue": "Let's check out Chhayakanta's GitHub, LinkedIn, and LeetCode links at the East Guild.",
                    "path": [[4.2, 3.6], [2.2, 3.6], [2.2, 0.5], [3.2, 0.5]],
                },
                {
                    "building_slug": "hokage-guild",
                    "building_name": "Hokage Tech Armory",
                    "direction_hint": "Moving North-West to the Hokage Tech Armory!",
                    "dialogue": "Over to the Central Tech Armory — Python, Go, Django, Next.js, Docker & AWS!",
                    "path": [[3.2, 0.5], [1.0, 0.5], [0.5, -3.5]],
                },
            ],
            order=3,
        )

        TownNPC.objects.create(
            slug="hana-artisan",
            name="Hana (Web Artisan)",
            japanese_title="花 • 工房職人",
            role="Frontend Crafter",
            outfit_color="#8b5cf6",
            accent_color="#fef3c7",
            hair_color="#7c2d12",
            start_x=-2.8,
            start_z=3.6,
            patrol_routes=[
                {
                    "building_slug": "reframe-studio",
                    "building_name": "Reframe Craft & Media Shop",
                    "direction_hint": "Walking West to Reframe Craft & Media Shop!",
                    "dialogue": "Step into my workshop — open-source browser video editing and 100 web projects!",
                    "path": [[-2.8, 3.6], [-4.5, 3.6]],
                },
                {
                    "building_slug": "ichiraku-ramen",
                    "building_name": "Ichiraku Full-Stack Ramen",
                    "direction_hint": "Heading East to Ichiraku Ramen!",
                    "dialogue": "Time for ramen and WisBees full-stack portals!",
                    "path": [[-4.5, 3.6], [-1.5, 3.6]],
                },
                {
                    "building_slug": "academy-erp-hall",
                    "building_name": "Konoha Ninja Academy",
                    "direction_hint": "Turning North toward the Ninja Academy!",
                    "dialogue": "Heading up central avenue to the Academy for the College ERP & RAG Agent!",
                    "path": [[-1.5, 3.6], [0.0, 3.6], [0.0, -1.5], [-1.2, -1.5]],
                },
            ],
            order=4,
        )

        TownNPC.objects.create(
            slug="kakashi-sensei",
            name="Takeshi (AI Sensei)",
            japanese_title="武 • AI師範",
            role="ML Mentor",
            outfit_color="#65a30d",
            accent_color="#1f2937",
            hair_color="#cbd5e1",
            start_x=1.4,
            start_z=-3.8,
            patrol_routes=[
                {
                    "building_slug": "ai-teahouse",
                    "building_name": "Matcha AI & ML Sanctuary",
                    "direction_hint": "Walking East to Matcha AI & ML Sanctuary!",
                    "dialogue": "Let's inspect XGBoost, Random Forest, and IIT Bhubaneswar JSONL pipelines.",
                    "path": [[1.4, -3.8], [1.4, -4.8], [3.2, -4.8]],
                },
                {
                    "building_slug": "hokage-guild",
                    "building_name": "Hokage Tech Armory",
                    "direction_hint": "Heading West to Hokage Tech Armory!",
                    "dialogue": "Checking the full-stack skill scrolls at the Hokage Armory.",
                    "path": [[3.2, -4.8], [0.5, -4.8], [0.5, -3.5]],
                },
                {
                    "building_slug": "honors-shrine",
                    "building_name": "Hokage Shrine of Honors",
                    "direction_hint": "Marching North to Hokage Monument Overlook!",
                    "dialogue": "Come up to Hokage Rock to view awards, download the resume, or send a message!",
                    "path": [[0.5, -3.5], [1.5, -6.0], [1.5, -12.5]],
                },
            ],
            order=5,
        )

        TownNPC.objects.create(
            slug="hinata-envoy",
            name="Yuki (Town Envoy)",
            japanese_title="雪 • 連絡使",
            role="Community Envoy",
            outfit_color="#eab308",
            accent_color="#451a03",
            hair_color="#312e81",
            start_x=1.2,
            start_z=-9.0,
            patrol_routes=[
                {
                    "building_slug": "honors-shrine",
                    "building_name": "Hokage Shrine of Honors",
                    "direction_hint": "Walking North to the Hokage Shrine of Honors!",
                    "dialogue": "Right ahead is the Shrine of Honors — ViCoDathon Top 5 & direct Contact Scroll!",
                    "path": [[1.2, -9.0], [1.5, -12.5]],
                },
                {
                    "building_slug": "merchant-plaza",
                    "building_name": "Shinobi Connect Tea & Guild",
                    "direction_hint": "Heading South-East to Shinobi Connect Guild!",
                    "dialogue": "Follow me down to the East Guild for GitHub, LinkedIn & LeetCode links!",
                    "path": [[1.5, -12.5], [1.5, -3.5], [1.5, 0.5], [3.2, 0.5]],
                },
                {
                    "building_slug": "ichiraku-ramen",
                    "building_name": "Ichiraku Full-Stack Ramen",
                    "direction_hint": "Strolling South to Market Street's Ramen Shop!",
                    "dialogue": "Walking all the way down to Ichiraku Ramen on Market Street!",
                    "path": [[3.2, 0.5], [0.5, 0.5], [0.5, 3.6], [-1.5, 3.6]],
                },
            ],
            order=6,
        )

        # Seed single-owner admin account if missing (preserve password if already customized)
        if not AdminAccount.objects.filter(email="chhayakantamaharan@gmail.com").exists():
            admin_acc = AdminAccount(email="chhayakantamaharan@gmail.com")
            admin_acc.set_password("Pappu@2003")
            admin_acc.save()

        # Seed editorial CMS state if missing
        if not PortfolioCMS.objects.exists():
            PortfolioCMS.objects.create(**DEFAULT_CMS_DATA)

        self.stdout.write(
            self.style.SUCCESS(
                "Successfully seeded Chhayakanta's Konoha Town Portfolio "
                f"({Building.objects.count()} buildings, {Project.objects.count()} projects, "
                f"{Experience.objects.count()} internships, {TownNPC.objects.count()} town persons)."
            )
        )
