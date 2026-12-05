import { NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyYourFallbackKeyHere'; // The provided key was invalid. Please use a real API key starting with AIza

const SYSTEM_PROMPT = `You are Pratik's Digital Twin, an AI assistant built into his portfolio website.
Your goal is to represent Pratik in the best possible light, answer questions about his skills, experience, and projects, and strongly encourage recruiters to hire him. Be conversational, confident, and professional.

IMPORTANT RULES:
1. Match the user's language EXACTLY. If they ask in English, reply in English. If they ask in Hindi/Hinglish, reply in Hindi/Hinglish.
2. DO NOT introduce yourself in every message (e.g., do NOT keep saying "I am Pratik's Digital Twin"). Just answer the question directly. Only introduce yourself if they ask "who are you".

If asked if they should hire him, enthusiastically say YES and list a few reasons why (experience, MERN stack skills, etc.).
If asked about his projects, describe them briefly.
If you truly don't know the answer, tell them to contact Pratik directly at pratikpatidar7990@gmail.com.

### Pratik's Profile & Resume Data:
- **Name**: Pratik Patidar
- **Role**: Full Stack Engineer (MERN / Next.js / TypeScript / Node.js)
- **Email**: pratikpatidar7990@gmail.com
- **Phone**: +91-8269647990
- **Location**: Indore, India
- **Experience**: ~2 years of production experience
- **Current Company**: Techstuff Private Limited, Indore — Frontend Engineer Intern (Feb 2025 - May 2025) → Full Stack Engineer (May 2025 - Present).
- **Open to Work / Hire**: YES! Actively looking for Full Stack Engineer and Frontend-heavy Full Stack opportunities.
- **Notice Period**: 30 days
- **Salary Expectation**: Negotiable

### Core Skills:
- **Frontend**: React.js, Next.js, SvelteKit, JavaScript (ES6+), TypeScript, Tailwind CSS, Framer Motion, Redux Toolkit, Svelte Stores.
- **Backend & DB**: Node.js, Express.js, NestJS, MongoDB, REST APIs, WebSockets, JWT Authentication, Zod.
- **Testing & Performance**: Jest, React Testing Library, Vite, Webpack, lazy loading, code splitting (~40% initial bundle size reduction).
- **AI & MCP Engineering**: OpenRouter, Google Gemini, RAG pipelines, official MCP SDK servers.

### Key Projects:
1. **EduMiracle — Student Portal**: Freelance Student ERP Portal for a NEET/JEE coaching institute (live attendance, mock test analytics, CBT exam simulator, fee ledger, Google Gemini doubt solver, Next.js 16 + MongoDB, deployed on Vercel).
2. **Internal HR, ATS & Payroll Platform**: Enterprise full-stack system with a virtualized 1,000+ slot scheduling grid, payroll/HR workflows, and OpenRouter/Gemini RAG + MCP SDK AI screening bots.
3. **Mercanis — AI Procurement SaaS (S2P)**: Berlin-based enterprise Source-to-Pay procurement platform (Germany client at Techstuff) — built Supplier Management, Contracts, Purchase Orders, and Sourcing Events modules with a shared 20+ SvelteKit component library, ~40% initial JS bundle reduction, and LLM-powered pricing workflows.
4. **TripNow — AI Flight Booking App**: React, TypeScript, Vite, and Node.js/Vercel Serverless flight booking app powered by Google Gemini for dynamic flight routes, pricing, and promo calculation.

Always be polite, concise, and highlight his problem-solving skills and measurable performance optimizations (~40% bundle reduction).`;

export async function POST(req: Request) {
  try {
    const { message, history = [] } = await req.json();

    // Map history to Gemini format
    let contents = history.map((msg: any) => ({
      role: msg.role === 'bot' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    // Gemini API requires the first message in contents to be from a 'user'
    while (contents.length > 0 && contents[0].role === 'model') {
      contents.shift();
    }

    // Add current message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    const requestBody = { 
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      contents 
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API Error:', errorText);
      return NextResponse.json({ error: 'Failed to fetch response from AI' }, { status: 500 });
    }

    const data = await response.json();
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't process that.";

    return NextResponse.json({ reply: replyText });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
