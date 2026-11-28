<div align="center">

<img src="./public/spirit-banner.jpg" alt="Spirit — Agentic AI Marketplace for India's Artisans" width="100%" />

# Spirit

**An Agentic AI Marketplace for India’s Artisans**  
*Every craft with its maker, its story and a fair price.*

[![Live Demo](https://img.shields.io/badge/Live_Demo-spirit--rosy.vercel.app-E8A33D?style=for-the-badge&logo=vercel&logoColor=black)](https://spirit-rosy.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_15-PWA-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Gemini 2.5 Flash](https://img.shields.io/badge/Gemini_2.5_Flash-Multimodal_%2B_Grounding-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://aistudio.google.com/)
[![Sarvam AI](https://img.shields.io/badge/Sarvam_AI-Indic_Voice-D9532F?style=for-the-badge)](https://www.sarvam.ai/)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-Live_DB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

[Live App](https://spirit-rosy.vercel.app) · [GitHub Repository](https://github.com/bishnu24ise-prog/Spirit) · [API Endpoints](#-api-reference) · [Local Setup](#-local-setup)

</div>

---

## Overview

India's weavers, potters, woodcarvers, and metalworkers often sit outside online retail—middlemen capture up to 70–80% of retail margins while maker identities and heritage stories disappear.

**Spirit** pairs an offline-first **Artisan OS (Celine)** with **five autonomous AI agents** and a **human-in-the-loop WhatsApp Approval Gate**. An artisan speaks in their own language and snaps one phone photo; Spirit drafts the story, SEO listing, and fair-wage price—and nothing goes public until the artisan taps **Approve**.

---

## Architecture & End-to-End Flow

```mermaid
flowchart LR
    A["Artisan Voice (Sarvam AI)<br/>+ Craft Photo"] --> B["Story Agent<br/>Heritage & Bio"]
    A --> C["Listing Agent<br/>Multimodal Vision"]
    C --> D["Pricing Agent<br/>Fair Floor + Search Grounding"]
    B --> E["WhatsApp Approval Gate<br/>(Twilio + 1-Tap UI)"]
    D --> E
    E -->|Artisan Approves| F["Live Buyer Marketplace<br/>+ MongoDB Atlas"]
    F --> G["Buyer Concierge &<br/>Bulk-Deal Agent"]
    F --> H["ONDC Beckn 1.2.0 &<br/>Co-op Observatory"]
```

---

## The 5 Autonomous AI Agents

| Agent | Input → Output | Key Capability | Endpoint |
| :--- | :--- | :--- | :--- |
| **1. Story Agent** | Voice → Maker Story | Captures generational lore, motif symbolism & provenance in Indic languages | `POST /api/agents/story` |
| **2. Listing Agent** | Photo → Faithful Listing | Multimodal Gemini vision extracts weave, glaze, dimensions & SEO tags without exaggeration | `POST /api/agents/listing` |
| **3. Pricing Agent** | Costs + Market → Fair Price | Living-wage floor guardrail (`₹70+/hr`) + Google Search Grounding retail benchmarks | `POST /api/agents/pricing` |
| **4. Bulk-Deal Agent** | B2B Request → Quote Draft | Realistic cluster lead times, milestone escrow & floor-protected wholesale pricing | `POST /api/agents/bulk-deal` |
| **5. Buyer Concierge** | Plain Need → Maker Match | Semantic matchmaking across craft, region, budget & verified GI provenance | `POST /api/agents/concierge` |

---

## Core Modules

- **Artisan OS (Celine)**: Voice-first Indic onboarding (`en-IN`, `hi-IN`, `kn-IN`, `gu-IN`, `bn-IN`, `ta-IN`) via Sarvam AI `saarika:v2`, real photo upload, auto-generated listings, Fair Price Guard, and offline-first Digital Khata.
- **WhatsApp Approval Gate**: Human-in-the-loop sovereignty—artisans review and approve, counter, or decline every listing and bulk deal before buyers see it, backed by Twilio WhatsApp Messaging + in-app simulator.
- **Buyer Marketplace**: Filter by craft, region, maker, and story; inspect verifiable **GI Provenance Cards**; simulate direct **UPI Checkout**; and earn **Craft Points**.
- **Co-op Observatory**: Anonymized cluster demand trends, fair-wage multipliers, and middleman margin-gap telemetry.
- **ONDC Gateway**: Open **Beckn 1.2.0** JSON catalog adapter (`GET /api/ondc/catalog`) for interoperable discovery.
- **Next.js 15 PWA**: Installable mobile-first web app with `manifest.webmanifest` and offline Service Worker (`public/sw.js`).

---

## API Reference

| Method | Route | Purpose |
| :--- | :--- | :--- |
| `GET` / `POST` | `/api/products` | Fetch seeded/live catalog and persist approved listings to MongoDB Atlas |
| `POST` | `/api/voice/transcribe` | Transcribe Indic audio clips via Sarvam AI (`saarika:v2`) |
| `POST` | `/api/whatsapp/approval` | Dispatch Twilio WhatsApp alerts and record artisan approval decisions |
| `GET` | `/api/ondc/catalog` | Generate ONDC / Beckn 1.2.0 catalog payload |
| `POST` | `/api/agents/{story,listing,pricing,bulk-deal,concierge}` | Execute each autonomous AI agent |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend & PWA** | Next.js 15 (App Router), React 19, Tailwind CSS v4, Lucide Icons, Recharts, `next/font` |
| **AI & Voice** | Google Gemini 2.5 Flash (Multimodal + Search Grounding), Sarvam AI (`saarika:v2`) |
| **Database** | MongoDB Atlas (`spirit.products`) + `localStorage` & Service Worker cache |
| **Messaging & Open Network** | Twilio WhatsApp API, ONDC / Beckn 1.2.0 JSON Adapter |
| **Deployment** | Vercel ([spirit-rosy.vercel.app](https://spirit-rosy.vercel.app)) |

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (copy .env.example to .env.local)
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. All AI, voice, database, and WhatsApp routes include clean local fallbacks if optional keys are omitted.

---

## Team Dreamers

Built for **Gav Hackathon 2026**:
- **Ansika Singh** ([@Ansika-Singh](https://github.com/Ansika-Singh) / [@Ansika2004](https://github.com/Ansika2004)) — System Architecture, Full-Stack Marketplace & AI Agents
- **Bishnu Kumar Sardar** ([@bishnu24ise-prog](https://github.com/bishnu24ise-prog)) — Multi-Agent Workflows, Sarvam/Twilio/MongoDB Integrations & Deployment
