# Chhayakanta Maharana — Portfolio & CMS Platform

A full-stack editorial portfolio and content management system built with **Next.js 15, React 19, and Tailwind CSS v4** on the frontend and **Django + Django REST Framework + NeonDB (PostgreSQL)** on the backend.

## Features

- **Editorial Portfolio (`/`):**
  - **Responsive Hero & Capsule Navigation:** Split-diagonal desktop hero and slanted mobile hero with custom `C` monogram logo, smoothly transitioning from top nav to a left vertical capsule on desktop (`md+`) and a compact top horizontal capsule on mobile starting from `#about`.
  - **About & Engineering Pillars:** Structured overview paired with **Design**, **Development**, and **Maintenance** pillars.
  - **Skills Matrix:** Full-color icons organized into **USING NOW** (`Python`, `Django`, `GoLang`, `PostgreSQL`, `MongoDB`, `React`, `Next.js`, `Node.js`, `Express.js`, `Tailwind`, `Bootstrap`, `AWS`, `IBM Cloud`, `REST APIs`, `Docker`, `JavaScript`, `TypeScript`, `Git`), **LEARNING** (`Data Science`, `Machine Learning`, `Deep Learning`, `Generative AI`), and **OTHER SKILLS**.
  - **Filterable Portfolio & Multi-Screen Case Studies:** Interactive filtering (`ALL`, `FULL-STACK`, `AI & SYSTEMS`) with direct **Live ↗**, **GitHub ↗**, and **View Case Study** controls plus multi-screenshot galleries for **DRDO Unified Station & UASS**, **College Admission Agent**, **WisBees Portals & Buzz** (`ops.wisbees.com`, `fret.wisbees.com`, `buzz.wisbees.com`), **GCEK ERP System**, **EcoPack-AI**, **SkyGuard AI**, and **EcoEstate India**.
  - **Experience & Dedicated Hackathons Sections:** Dedicated **Work Experience** timeline (`WisBees`, `DRDO`, `IIT Bhubaneswar`, `Infosys Springboard`) separated cleanly from **Hackathons** (**ViCoDathon 2026 – Top 5 Position / ABTalks** and **EcoEstate India – BPUT Hackathon 2026**).
  - **Contact Pipeline:** Validated inquiry form backed by NeonDB persistence and Gmail SMTP email delivery.
- **Protected Admin Studio (`/admin`):**
  - Token-authenticated owner CMS for switching across 5 color themes (`monochrome`, `espresso`, `navy`, `emerald`, `burgundy`), editing all sections/items, uploading cover & gallery screenshots, inserting custom sections, managing inbox messages, and changing the admin password.

## Project Structure

- `frontend/` — Next.js 15 App Router UI (`/`, `/admin`, and preserved legacy `/town`), Tailwind CSS v4, TypeScript
- `backend/` — Django & DRF API (`/api/cms/`, `/api/cms-admin/*`, `/api/contact/`, `/api/resume/`), NeonDB PostgreSQL models, media uploads

## Running Locally

### 1. Configure Environment (`backend/.env`)
Create `backend/.env` with your PostgreSQL (`DATABASE_URL`) and SMTP credentials before running migrations (keep `.env` untracked — it is excluded by `.gitignore`).

### 2. Start Django Backend (`http://127.0.0.1:8000`)
```powershell
cd e:\Portfolio\backend
python manage.py migrate
python manage.py runserver 8000
```

### 3. Start Next.js Frontend (`http://localhost:3000`)
```powershell
cd e:\Portfolio\frontend
npm install
npm run dev
```

Or launch both servers with:
```powershell
cd e:\Portfolio
./start_portfolio.ps1
```
