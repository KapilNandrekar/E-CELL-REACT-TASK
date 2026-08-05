# Elevate Your Interview — AI Prep Tool

A modern, responsive React web application designed to help candidates prepare for job interviews. Built for the DJSCE ECELL committee selection task, this tool leverages the Google Gemini API to generate tailored interview questions and ideal answers based on a user's professional profile.

---

## Features

- **Dynamic Question Generation** — Creates 5 challenging, role-specific questions based on the candidate's target role, experience level, and core skills.
- **On-Demand Answers** — Connects to the Gemini API to fetch and display the ideal, professional answer for any generated question.
- **Premium UI/UX** — Custom design using the Outfit font, staggered entrance animations, custom CSS ripple effects, and a responsive glassmorphic layout.
- **Error Handling** — Graceful error catching for API limits and missing keys.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Custom CSS3 (animations & transitions) |
| AI Integration | `@google/genai` (Google Gen AI SDK) |
| Model | `gemini-3.6-flash` |
| Deployment | Vercel |

---

## Getting Started (Local Development)

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- A free Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-interview-prep.git
cd ai-interview-prep
```

### 2. Install dependencies

```bash
npm install
```

> **Note:** If you see an install-scripts warning about `@google/genai` or `protobufjs`, run:
> ```bash
> npm install-scripts approve @google/genai
> ```

### 3. Set up environment variables

Create a `.env` file in the project root (same level as `package.json`):

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Deployment

This project is optimized for deployment on **Vercel**.

1. Import the repository into your Vercel dashboard.
2. Add `VITE_GEMINI_API_KEY` under **Environment Variables** in the project settings.
3. Click **Deploy**.

---

## Design Philosophy

The UI reflects the DJSCE ECELL brand — deep orange and yellow gradients, plus a subtle geometric background pattern representing the "right brain" creativity of the logo.

---

## License

_Add a license here (e.g., MIT) if this is going on a public repo._
