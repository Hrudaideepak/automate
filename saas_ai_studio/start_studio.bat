@echo off
echo =========================================
echo    STARTING LOCAL AI MOVIE STUDIO
echo =========================================

echo [1/4] Starting Ollama (Llama 3)...
start "Ollama Engine" cmd /k "ollama run llama3"

echo [2/4] Starting ComfyUI (Image Generator)...
cd C:\Users\PC\Desktop\hrudai\automate\ComfyUI_windows_portable
start "ComfyUI" cmd /k "run_nvidia_gpu.bat"

echo [3/4] Starting FastAPI Backend (CrewAI)...
cd C:\Users\PC\Desktop\hrudai\automate\saas_ai_studio\backend
start "Backend API" cmd /k ".\venv\Scripts\activate && uvicorn main:app --host 0.0.0.0 --port 8000"

echo [4/4] Starting Next.js Frontend...
cd C:\Users\PC\Desktop\hrudai\automate\saas_ai_studio\web
start "Next.js UI" cmd /k "npm run dev"

echo =========================================
echo All services are spinning up!
echo Opening your browser in 5 seconds...
echo =========================================
timeout /t 5
start http://localhost:3000
