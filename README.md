# ScamShield – AI-Powered Scam Detection and Cybersecurity Assistance Platform

ScamShield checks suspicious SMS messages, WhatsApp messages, URLs, and payment
requests, and explains **why** something looks dangerous instead of just
flagging it. Built in an 8-hour hackathon by a team of four.

**Live demo:** https://scam-shield-ai-alpha-amber.vercel.app
**API:** https://scamshield-ai-5mxl.onrender.com (first request may take ~1 min
to wake up on the free tier)

> ⚠️ Automated check only. A LOW result does not mean a message or link is
> safe — it means our current rules found no warning signs.

---

## What it does

| Feature | What it does | Status |
|---|---|---|
| Message Analyzer | Paste any SMS/email/message, get a risk level and explanation | ✅ Working |
| URL Scanner | Checks a link's structure for phishing/scam patterns | ✅ Working |
| Payment Checker | Flags payment requests tied to prizes, jobs, refunds, KYC, etc. | ✅ Working |
| Cybersecurity Guidance | Returns practical safety advice with cited sources | ✅ Working (keyword-based retrieval) |
| Scan History | Shows scan type, risk level, and time — never the message text | ✅ Working (stored only on your device) |
| Android App | Installable APK wrapping the same web app | ✅ Working |
| Automatic SMS/WhatsApp Alerts | Pops up "Possible scam" for HIGH-risk notifications, opt-in | ✅ Working (Android app only) |
| ML Classifier | Trained scikit-learn model as a secondary signal | ⚠️ Trained, not yet wired into the live API |
| Spam Call Detection | Warn on incoming calls | ❌ Not built — see "What's next" |

---

## How a check works

1. You submit a message or URL.
2. **Rules engine** looks for scam indicators: requests for OTP/PIN/password,
   urgency + payment combinations, remote-access app mentions, shortened or
   lookalike URLs, raw IP addresses, missing HTTPS, `.apk` download links, etc.
3. Each indicator has a severity (`critical` or `medium`). These combine into
   an overall **LOW / MEDIUM / HIGH** risk level.
4. **Guidance retrieval** matches keywords from the message and indicators
   against a small set of trusted sources (CISA, NPCI, FTC, National Cyber
   Crime Reporting Portal) and returns relevant advice with the source link.
5. If an `OPENAI_API_KEY` is configured, an LLM rewrites the explanation in
   simple language, grounded only in the retrieved sources. Without a key,
   a clear fallback explanation and the sources are still returned.

**Important distinction:** the risk level is decided entirely by code (rules
and, optionally, a classifier) — never by the LLM. The LLM, when used, only
explains results already computed; it never classifies risk itself. This
keeps the system safe from prompt injection inside a scam message.

### Honesty notes for judges

- Detection today is **rule-based**, not a trained ML model in production.
  A classifier (TF-IDF + Logistic Regression / SVM) was trained on a small
  sample dataset but is not yet connected to the live API.
- Guidance retrieval is **keyword matching** over a handful of curated
  documents, not vector embeddings or FAISS similarity search.
- "LOW risk" is reported as *no indicators found*, never as a guarantee of
  safety.

---

## Architecture

```
React + TypeScript + Tailwind (Vercel)
        │  POST /api/analyze
        ▼
FastAPI backend (Render)
  ├─ detection/rules.py   → rule-based indicators (URL + message)
  ├─ ml/model.py          → optional classifier signal (currently unavailable)
  └─ rag/guidance.py      → keyword retrieval + optional LLM explanation
```

The same frontend is packaged as an **Android APK** via Capacitor. The native
Android layer adds a `NotificationListenerService` that watches SMS and
WhatsApp notifications (opt-in, access must be granted manually), redacts
long numbers and emails, sends the text to the same `/api/analyze` endpoint,
and shows a system notification if the result is HIGH risk.

---

## API

### `POST /api/analyze`

```json
{ "type": "message", "content": "Share your OTP now or your account will be blocked" }
```

`type` is `"message"` or `"url"`.

```json
{
  "risk_level": "HIGH",
  "indicators": [
    { "code": "SENSITIVE_INFO_REQUEST", "severity": "critical",
      "reason": "...", "evidence": "..." }
  ],
  "ml": { "available": false, "flagged": false },
  "explanation": "...",
  "actions": ["..."],
  "sources": [{ "title": "...", "url": "..." }],
  "guidance_status": "ok",
  "disclaimer": "Automated check. LOW does not mean safe."
}
```

`ml.available` is `false` until a compatible model is wired in. Invalid input
returns HTTP 422.

### `GET /api/health`

Returns `{"status": "ok"}`.

---

## Tech stack

- **Frontend:** React, TypeScript, Tailwind CSS, Vite, React Router
- **Backend:** Python, FastAPI, Pydantic
- **ML (trained, not yet live):** scikit-learn, pandas, TF-IDF, Logistic
  Regression / Linear SVM
- **Guidance:** curated knowledge base + keyword retrieval, optional
  OpenAI call for explanation wording
- **Mobile:** Capacitor (Android), native Kotlin/Java notification listener
- **Hosting:** Vercel (frontend), Render (backend)

---

## Running it locally

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # or source .venv/bin/activate on macOS/Linux
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Visit `http://localhost:8000/docs` to try the API directly.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_URL` in `frontend/.env` to point at your backend
(defaults to `http://localhost:8000`).

### Android APK

```bash
cd frontend
npm run build
npx cap sync android
cd android
./gradlew assembleDebug      # gradlew.bat on Windows
```

The debug APK is produced at
`frontend/android/app/build/outputs/apk/debug/app-debug.apk`.

---

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `ALLOWED_ORIGINS` | Backend (Render) | Comma-separated list of allowed frontend origins |
| `OPENAI_API_KEY` | Backend (Render) | Optional — enables LLM-written explanations |
| `VITE_API_URL` | Frontend / Android build | Backend URL the app calls |

Never commit real values — use `.env.example` as a template and keep `.env`
out of version control (already covered by `.gitignore`).

---

## Team

| Member | Area |
|---|---|
| Member 1 | Architecture, backend integration, deployment, repo management |
| Member 2 | ML model, rule-based detection engine, URL analysis |
| Member 3 | Cybersecurity knowledge base, guidance retrieval, LLM integration |
| Member 4 | React frontend, UI/UX, mobile app, API integration |

---

## What's next

- Wire the trained ML classifier into the live `/api/analyze` response
- Replace keyword-based guidance retrieval with embeddings + FAISS
- Expand the training dataset beyond the current small sample
- User-reported number list for call warnings (not automatic spam-call
  detection — there is no reliable way to flag a number as spam without a
  verified database)
- Publish a signed release APK (current build is debug-only)

---

## Disclaimer

ScamShield is a hackathon prototype for demonstration purposes. It is not a
certified security product, does not guarantee detection of all scams, and
should not be relied on as a sole safeguard against fraud.
