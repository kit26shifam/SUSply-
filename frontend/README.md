# SUSPLY – Next-Generation Campus Reuse Ecosystem
> **"Don't Waste It. Pass It On."**

[![UN SDG 12](https://img.shields.io/badge/UN%20SDG-12%20Responsible%20Consumption-brightgreen)](https://sdgs.un.org/goals/goal12)
[![React](https://img.shields.io/badge/React-18.3-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-Neon%20Dark-emerald)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple)](https://vitejs.dev/)

**SUSPLY** is an intelligent campus sustainability ecosystem connecting university students who possess unused academic and personal supplies with students who need them. SUSPLY directly addresses UN Sustainable Development Goal 12 (Responsible Consumption and Production) by eliminating unnecessary retail purchases, reducing financial pressure on students, and minimizing campus landfill waste.

---

## 🎨 Visual Identity & Color Palette

- **Background (Deep Black):** `#050805`
- **Secondary Background:** `#0B110B`
- **Primary Neon Green:** `#39FF14`
- **Secondary Green:** `#A3FF6F`
- **Card Background:** `#111A12`
- **Borders:** Subtle Neon Green Glassmorphism (`rgba(57, 255, 20, 0.15)`)
- **Main Typography:** Pure White (`#FFFFFF`) with Space Grotesk / Inter
- **Secondary Text:** Soft Slate Grey (`#A0A8A0`)

---

## 🚀 Key Modules & Capabilities

### 1. Landing Page & 3D Orbit Visualization
- **Hero Section:** "Your Unused Items. Someone Else's Opportunity."
- **Interactive Orbit Canvas:** Illustrates scientific calculators (TI-84 / Casio fx), engineering textbooks (Halliday & Resnick, CLRS), lab coats (100% cotton), and electronics (Arduino) continuously circulating between campus peers.
- **Sustainability Ticker:** Real-time counters showing total items reused, manufacturing CO₂e emissions averted, dollars saved, and active campus students.
- **Sample Data Notice:** Clearly labeled demonstration data notice to uphold scientific transparency under UN SDG 12.

### 2. Smart Campus Marketplace
- **9 Core Academic Categories:**
  1. Engineering Textbooks
  2. General Books
  3. Scientific Calculators
  4. Lab Equipment
  5. Lab Coats
  6. Electronics
  7. Stationery
  8. College Accessories
  9. Other Essentials
- **Multi-Filter System:** Filter by Category, Transaction Type (`Donate (Free)`, `Exchange`, `Optional Resale`), Physical Condition (`New`, `Like New`, `Good`, `Fair`), Price range slider, and Sort order.
- **Intelligent Natural Language Search:** Type queries like `"scientific calculator available for exchange"` or `"free lab coat for chemistry"` to auto-parse parameters.

### 3. Add Item Module with AI Assistant
- **AI Smart Categorizer & LCA Estimator:** Automatically detects category, physical condition, fair student price range, and lifecycle carbon offset (kg CO₂e).
- **1-Click Preload Presets:** Instant testing with preloaded TI-84 Plus, Cotton Lab Coat, or CLRS Bible.
- **Designated Campus Pickup Spots:** Pre-configured safe meeting zones (Central Library, Science Quad, Engineering Wing, Student Activity Center).

### 4. Secure Request & Exchange Workflow
- Status lifecycle: `AVAILABLE` → `REQUESTED` → `ACCEPTED` → `HANDED OVER`
- **Contactless 4-Digit Handover PIN:** Upon acceptance, a secure 4-digit code is generated. At meetup, the owner verifies the code in the Handover Modal, triggering confetti, transferring status to `HANDED OVER`, and logging positive environmental impact.

### 5. Student Dashboard
- Personalized greeting, student ID, major, college, and class year.
- 4 Neon metric cards: Items Listed, Active Requests, Successful Exchanges, and Estimated Money Saved.
- Sub-tabs: **My Listings**, **Incoming Requests** (with Accept/Decline), **Outgoing Requests** (with PIN display), **AI Recommended**, **Saved Items**, and **Eco-Scorecard** (Level 3 Circular Citizen progress).

### 6. Administration & Moderation Console
- Authority console for Campus Sustainability Officers (`Dr. Aris Thorne`).
- Student reports queue for misleading condition, commercial reselling, or prohibited items.
- Listing moderation with 1-click removal and audit logs.

### 7. UN SDG 12 Interactive Impact Calculator
- Interactive sliders for textbooks, calculators, lab coats, and electronics.
- Computes estimated kilograms of CO₂e averted, physical mass diverted from landfills, and direct student savings.
- Campus Zero-Waste Reuse Pledge.

---

## 🛠️ Project Structure

```
susply/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Responsive nav, notifications, demo user switcher
│   │   ├── Hero.tsx               # 3D orbit simulation, natural language search, impact metrics
│   │   ├── Marketplace.tsx        # 9 categories, filter bar, sorting, item catalog
│   │   ├── ItemCard.tsx           # Neon glassmorphism card with condition & status
│   │   ├── ItemDetailModal.tsx    # Full specs, photo view, owner trust, LCA breakdown
│   │   ├── AddItemModal.tsx       # AI assist categorizer, photo picker, presets
│   │   ├── RequestModal.tsx       # Request form, pickup timing, privacy guard
│   │   ├── HandoverModal.tsx      # 4-digit PIN verification modal with confetti
│   │   ├── StudentDashboard.tsx   # 6 tabbed views, metrics, incoming & outgoing requests
│   │   ├── AdminDashboard.tsx     # Moderation queue, reports review, platform KPIs
│   │   ├── SustainabilitySection.tsx # UN SDG 12 interactive calculator & pledge
│   │   ├── HowItWorksSection.tsx  # 4-step interactive circular sequence
│   │   ├── AuthModal.tsx          # .edu email verification and demo account switcher
│   │   ├── ArchitectureModal.tsx  # PostgreSQL schema, API routes, and future roadmap
│   │   ├── ReportModal.tsx        # Community flagging & report modal
│   │   └── Footer.tsx             # SDG 12 badge, reset trigger, copyright
│   ├── context/
│   │   └── AppContext.tsx         # Unified reactive context, notifications, actions
│   ├── services/
│   │   └── dataService.ts         # Pre-seeded campus items, users, and LocalStorage sync
│   ├── types/
│   │   └── index.ts               # Strict TypeScript domain interfaces
│   ├── index.css                  # Cyber grid patterns, glassmorphism, glowing scrolls
│   ├── App.tsx                    # Layout shell & modal orchestration
│   └── main.tsx                   # App root
├── tailwind.config.js             # Neon green palette & glow utilities
├── package.json
└── README.md
```

---

## 🏃 Running the Application

The application is running live at:
```bash
http://127.0.0.1:5173/
```

To run manually or rebuild:
```powershell
cd "C:\Users\DELL\.gemini\antigravity\scratch\susply"
npm run build    # Produces optimized production bundle in /dist
npm run dev      # Starts Vite dev server with instant HMR
```

---

## 👥 Demo Profiles Included

1. **Alex Rivera** (`alex.rivera@techuniv.edu`) – Senior, Computer Science (Active lister & requester)
2. **Priya Sharma** (`priya.sharma@techuniv.edu`) – Sophomore, Biotechnology (Lab coats & equipment lister)
3. **Marcus Chen** (`marcus.chen@techuniv.edu`) – Junior, Mechanical Engineering (Calculators & drafters)
4. **Dr. Aris Thorne** (`aris.thorne@techuniv.edu`) – Campus Sustainability Officer (Admin portal access)
