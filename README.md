# Chhayakanta Maharana — 3D Konoha Japanese Town Portfolio

An interactive 3D Japanese town portfolio powered by **Next.js + Tailwind CSS + Three.js** on the frontend and **Django + Django REST Framework** on the backend, using the Konoha 3D village `.glb` model.

## Features
- **Full Town Overview on Launch**: Opens with an aerial panoramic view of the entire 3D Japanese town, Hokage Rock, cherry blossom petals, and Day / Dusk / Night lantern lighting.
- **Click Persons to Walk in Different Directions**: 6 interactive 3D townspeople stroll along Konoha streets toward different shops, restaurants, and buildings when clicked.
- **Click Buildings / Stores / Restaurants to Enter**: Walking into any of the 8 buildings opens a themed Japanese interior showcasing Chhayakanta's internships (WisBees, DRDO, IIT Bhubaneswar, Infosys Springboard), GitHub & live projects, skills, ViCoDathon Top 5 award, Resume PDF, and a Django-backed contact form.

## Running Locally

### 1. Start Django Backend (`http://127.0.0.1:8000`)
```powershell
cd e:\Portfolio\backend
python manage.py migrate
python manage.py seed_portfolio
python manage.py runserver 8000
```

### 2. Start Next.js Frontend (`http://localhost:3000`)
```powershell
cd e:\Portfolio\frontend
npm run dev
```

Or run `./start_portfolio.ps1` from `e:\Portfolio`.
