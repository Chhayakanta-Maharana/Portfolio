Write-Host "Starting Django backend on http://127.0.0.1:8000 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd e:\Portfolio\backend; python manage.py runserver 8000"

Write-Host "Starting Next.js frontend on http://localhost:3000 ..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd e:\Portfolio\frontend; npm run dev"
