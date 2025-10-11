# 🪄 Mstry Message

**Mstry Message** is an AI-powered messaging platform where users can chat with an intelligent assistant, get AI-generated message suggestions, and share personalized URLs that allow others to send or suggest messages.  
It combines **Next.js**, **MongoDB**, **NextAuth**, **shadcn UI**, and **AI integrations** for a modern, secure, and intelligent experience.

🔗 **Live Demo:** [mstry-message-ten.vercel.app](https://mstry-message-ten.vercel.app)

---

## 🚀 Features

- 🤖 **AI Chatbot** — Talk with an intelligent assistant powered by AI.  
- 💬 **AI Message Suggestions** — Get smart message suggestions based on user context and tone.  
- 🔗 **URL Generator** — Generate unique links for each user so others can suggest or send messages directly.  
- 🔐 **OTP Verification** — Secure login and signup using email-based OTP verification.  
- 🧠 **NextAuth Integration** — Robust authentication and session management.  
- 🗂️ **MongoDB Database** — Store users, messages, and AI suggestions efficiently.  
- 🎨 **shadcn UI + Tailwind CSS** — Modern, responsive, and accessible user interface.  
- ⚡ **Next.js App Router** — Fast, scalable, and serverless architecture.

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | [Next.js 14](https://nextjs.org/) (App Router) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) + Tailwind CSS |
| **Backend** | Next.js API Routes |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas) |
| **Authentication** | [NextAuth.js](https://next-auth.js.org/) with OTP |
| **AI Integration** | OpenAI / Groq API |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 🏗️ Project Structure

```
mstry-message/
├── app/
│   ├── (auth)/             # Login, Signup, OTP pages
│   ├── (dashboard)/        # User dashboard and AI features
│   ├── api/                # Backend routes (OTP, AI, Auth)
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css
├── components/             # UI components (Chat, Message Cards, etc.)
├── lib/                    # DB connection, utilities, helpers
├── models/                 # Mongoose models (User, Message, URL)
├── helpers/                # Email, AI, validation helpers
├── public/                 # Static assets
├── .env.local              # Environment variables
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env.local` file in the project root and add the following:

```bash
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
SMTP_URL=smtp://user:pass@smtp.server.com
GROQ_API_KEY=your_ai_api_key
```

---

## 🧠 AI Integration Example

```ts
import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  const { message, tone } = await req.json();
  const prompt = `Suggest 3 short, natural messages in a ${tone} tone for: "${message}"`;
  const result = await groq.chat.completions.create({
    model: "llama3-8b-8192",
    messages: [{ role: "user", content: prompt }],
  });
  return NextResponse.json({ suggestions: result.choices[0].message.content });
}
```

---

## 🧾 Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/mstry-message.git

# Go to the folder
cd mstry-message

# Install dependencies
npm install

# Run locally
npm run dev
```

App will be available at [http://localhost:3000](http://localhost:3000).

---

## 📬 OTP Verification Flow

1. User enters email → sends OTP via `/api/auth/send-otp`
2. Email contains 6-digit code (valid for 10 min)
3. User verifies OTP → account created/verified
4. Session handled via **NextAuth**

---

## 🌐 Deployment (Vercel)

1. Push code to GitHub.
2. Connect repo to [Vercel](https://vercel.com/).
3. Add environment variables in Vercel dashboard.
4. Deploy — done! 🚀

---

## 📸 Screenshots (optional)

You can add:
- Landing Page
- Chatbot Screen
- Message Suggestion Modal
- OTP Verification Screen
- Dashboard Page

---

## 💡 Future Enhancements

- 🗨️ Multi-user message threads  
- 🧩 AI personalization per user  
- 📱 Mobile-first responsive layout improvements  

---

## 👨‍💻 Author

**Bhuvan Kumar**  
Full Stack Developer | MERN & Next.js  
📧 bhuvankumar66666@gmail.com  
🌐 [mstry-message-ten.vercel.app](https://mstry-message-ten.vercel.app)

