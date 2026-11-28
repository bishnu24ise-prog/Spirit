# Spirit 🪡🏺
### *An Agentic AI Marketplace for India’s Artisans*
> **"Every craft with its maker, its story and a fair price."**

🌐 **Live App:** [https://spirit-rosy.vercel.app](https://spirit-rosy.vercel.app)  
📦 **GitHub Repository:** [https://github.com/bishnu24ise-prog/Spirit](https://github.com/bishnu24ise-prog/Spirit)

Built for **Gav Hackathon 2026** by **Team Dreamers**:
- **Ansika Singh** ([@Ansika-Singh](https://github.com/Ansika-Singh) / [@Ansika2004](https://github.com/Ansika2004))
- **Bishnu Kumar Sardar** ([@bishnu24ise-prog](https://github.com/bishnu24ise-prog))

---

## 🌟 The Vision

India's traditional craft clusters—weavers, potters, metalworkers, and wood artisans—face deep systemic challenges:
1. **Middlemen dictate prices**: Traders extract up to 70–80% of final retail margins while maker identities vanish.
2. **High digital barrier**: Online selling requires photography, SEO copywriting, catalog management, and tech literacy.
3. **Lost provenance & story**: Heritage techniques, generational folklore, and cultural context are stripped away.
4. **Intimidating bulk orders**: Commercial buyers and boutiques pressure artisans without transparent market pricing or production lead time calculators.

**Spirit** dismantles this dynamic with a multi-agent AI system where **five specialized agents do the heavy lifting while the artisan remains in absolute control** via voice and the WhatsApp Approval Gate.

---

## 🤖 The 5 Autonomous AI Agents

```
    [Artisan Voice / Indic Audio + Phone Photo]
                        │
                        ▼
   ┌─────────────────────────────────────────┐
   │ 1. Story Agent (/api/agents/story)      │ ➔ Extracts generational lore, technique & provenance
   └────────────────────┬────────────────────┘
                        │
   ┌────────────────────▼────────────────────┐
   │ 2. Listing Agent (/api/agents/listing)  │ ➔ Multimodal photo + voice note → faithful SEO listing
   └────────────────────┬────────────────────┘
                        │
   ┌────────────────────▼────────────────────┐
   │ 3. Pricing Agent (/api/agents/pricing)  │ ➔ Fair wage floor + Google Search Grounding market rate
   └────────────────────┬────────────────────┘
                        │
   ┌────────────────────▼────────────────────┐
   │ 4. Bulk-Deal Agent (/api/agents/bulk-deal) ➔ Lead times, volume tiers & B2B quote drafts
   └────────────────────┬────────────────────┘
                        │
   ┌────────────────────▼────────────────────┐
   │ 5. Buyer Concierge (/api/agents/concierge) ➔ Natural-language matchmaking & Provenance Cards
   └────────────────────┬────────────────────┘
                        │
                        ▼
    [WhatsApp Approval Gate (/api/whatsapp/approval)]
     ➔ Nothing commits or publishes until the artisan taps Approve!
                        │
                        ▼
    [Live Marketplace + MongoDB Atlas (/api/products)]
```

---

## ✅ Implemented Features & API Endpoints

- **Voice-to-Post Pipeline (`Artisan OS → Photo to Listing`)**:
  - Start/stop voice recording in **English (`en-IN`), Hindi (`hi-IN`), Kannada (`kn-IN`), Gujarati (`gu-IN`), Bengali (`bn-IN`), and Tamil (`ta-IN`)** via **Sarvam AI (`saarika:v2`)** at `POST /api/voice/transcribe` (with Web Speech API fallback).
  - Real craft photo upload (`FileReader` preview) + automatic craft category & maker extraction + auto-generated listing preview.
- **5-Agent Backend (`POST /api/agents/*`)**:
  - Powered by **Google Gemini 2.5 Flash** (including multimodal image analysis and **Google Search Grounding** for Pricing) with automatic deterministic fallback when offline or without an API key.
- **WhatsApp 1-Tap Approval Gate (`POST /api/whatsapp/approval`)**:
  - Integrated with **Twilio WhatsApp Messaging API** + interactive in-app WhatsApp Approval modal with queue switcher.
  - Approving a draft listing immediately publishes it live to the **Buyer Marketplace** and persists it to **MongoDB Atlas**.
- **Buyer Marketplace, Co-op Observatory & ONDC Gateway**:
  - Live filter by craft, region, maker, and story; **Provenance Cards**; **UPI Checkout** simulation; **Craft Points** wallet; **Celine Digital Khata**; **Co-op Fair-Wage Observatory**; and **ONDC Beckn JSON** catalog (`GET /api/ondc/catalog`).
- **MongoDB Atlas Persistence (`GET / POST /api/products`)**:
  - Auto-seeds `spirit.products` on first load and persists newly approved artisan listings alongside `localStorage` offline caching.
- **Next.js 15 PWA**:
  - Mobile-first installable PWA with `app/manifest.ts` (`/manifest.webmanifest`), `public/sw.js`, and `public/icon.svg`.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router, PWA), React 19, Tailwind CSS v4, Lucide Icons, Recharts, `next/font` (`Playfair Display`, `Inter`, `JetBrains Mono`)
- **AI & Voice**: Google Gemini 2.5 Flash (Multimodal + Google Search Grounding), Sarvam AI (`saarika:v2` Indic STT)
- **Database**: MongoDB Atlas (`spirit.products`) + `localStorage` / Service Worker offline cache
- **Messaging & Protocols**: Twilio WhatsApp Messaging API, ONDC / Beckn 1.2.0 JSON Adapter
- **Deployment**: Vercel ([https://spirit-rosy.vercel.app](https://spirit-rosy.vercel.app))

---

## 🚀 Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and add your keys:
   ```env
   GEMINI_API_KEY=
   SARVAM_API_KEY=
   MONGODB_URI=
   TWILIO_ACCOUNT_SID=
   TWILIO_AUTH_TOKEN=
   TWILIO_WHATSAPP_FROM=
   ARTISAN_WHATSAPP_TO=
   ```
   *(All AI, voice, database, and WhatsApp features include clean local fallbacks if optional keys are omitted.)*
3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## 👥 Contributors

- **Ansika Singh** — System Architecture, Full-Stack Marketplace & AI Agents
- **Bishnu Kumar Sardar** — Multi-Agent Workflows, Sarvam/Twilio/MongoDB Integrations & Deployment
