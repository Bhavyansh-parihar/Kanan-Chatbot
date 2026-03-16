# KANAN — AI-Powered Study Abroad Platform

A premium, luxury-editorial Next.js 14 web application for study abroad consultation, powered by Google Gemini AI.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm 9+

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd kanan-app
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Fill in the values in `.env.local`:
   | Variable | Description |
   |---|---|
   | `GEMINI_API_KEY` | Your Google Gemini API key (server-side only) |
   | `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service ID |
   | `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
   | `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open** [http://localhost:3000](http://localhost:3000) in your browser.

## ✨ Features

- **AI Chatbot**: Powered by Google Gemini 2.0 Flash, answers study abroad questions 24/7
- **Multi-step Consultation Form**: 3-step form with validation and EmailJS integration
- **Animated UI**: Framer Motion scroll-triggered animations throughout
- **Responsive Design**: Mobile-first, works on all screen sizes (375px – 1440px+)
- **Luxury-Editorial Design**: Navy + gold palette with Cormorant Garamond serif and DM Sans sans-serif fonts
- **8 Sections**: Hero, About, Services, How It Works, Success Stories, FAQ, Consultation Form, Footer

## 🛠 Tech Stack

| Technology | Usage |
|---|---|
| Next.js 14 | Framework (App Router) |
| Tailwind CSS v3 | Styling |
| ShadCN UI | Accordion & Select components |
| Framer Motion v11 | Animations |
| Google Gemini API | AI chatbot |
| EmailJS | Consultation form emails |
| Lucide React | Icons |
| Vercel | Deployment target |

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata, Navbar, ChatFAB)
│   ├── page.tsx            # Main page (all sections)
│   ├── globals.css         # CSS variables, animations, Tailwind
│   └── api/chat/route.ts   # Gemini API proxy
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── SuccessStories.tsx
│   │   ├── FAQ.tsx
│   │   └── ConsultationForm.tsx
│   └── ui/
│       ├── Chatbot.tsx
│       └── ChatFAB.tsx
└── lib/
    ├── gemini.ts           # Gemini system prompt + fetch helper
    └── emailjs.ts          # EmailJS send helper
```

## 🚢 Deploy to Vercel

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

## 📄 License

© 2025 KANAN. All rights reserved.
