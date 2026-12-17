# ScamShield-AI

ScamShield is an early prototype for checking suspicious links and scam messages.
Automated checks can miss threats; a low warning score does not prove a link is safe.

## Run the API locally

From the repository root, create/activate a Python virtual environment if needed,
install the backend dependencies, and start the API:

```powershell
python -m pip install -r backend/requirements.txt
python -m uvicorn app.main:app --app-dir backend --host 0.0.0.0 --port 8000
```

The health endpoint is `http://localhost:8000/api/health`.

## Run the web frontend

In a second terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open the Vite URL printed in the terminal. The default frontend API address is
for the Android emulator (`http://10.0.2.2:8000`). For the web app in a desktop
browser, set `VITE_API_BASE_URL=http://localhost:8000` in `frontend/.env.local`.

## Build a debug Android APK

Set `VITE_API_BASE_URL` in `frontend/.env.local` to a reachable HTTPS API address
before building an APK for a physical phone. Then run:

```powershell
cd frontend
npm run android:sync
npm run android:open
```

In Android Studio, wait for Gradle sync to finish, choose **Build > Build Bundle(s) / APK(s) > Build APK(s)**, then use the notification link to locate the debug APK. Android Studio and the Android SDK must be installed. A phone cannot reach a backend using `localhost`; use a deployed HTTPS address or a development tunnel.

## Current implementation notes

- URL checks and payment-trap checks are initial rules, not a reputation service or a trained URL classifier.
- The ML message model is optional. When a compatible saved model is unavailable, the API continues with rule checks.
- RAG guidance is still a fallback stub; review sources and advice before treating it as complete.
