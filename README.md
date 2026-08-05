Elevate Your Interview - AI Prep Tool
A modern, responsive React web application designed to help candidates prepare for job interviews. Built for the DJSCE ECELL committee selection task, this tool leverages the Google Gemini API to generate highly tailored interview questions and ideal answers based on a user's professional profile.

Features
1. Dynamic Question Generation: Creates 5 challenging, role-specific questions based on the candidate's target role, experience level, and core skills.

2. On-Demand Answers: Connects to the Gemini API to fetch and display the ideal, professional answer for any generated question.

3. Premium UI/UX: Features a custom, modern design utilizing the Outfit font, staggered entrance animations, custom CSS ripple effects, and a responsive glassmorphic layout.

4. Error Handling: Graceful error catching for API limits and missing keys.

 Tech Stack
1. Frontend: React, Vite, Custom CSS3 (Animations & Transitions)

2. AI Integration: @google/genai (Google Gen AI SDK)

3. Model: gemini-3.6-flash

4. Deployment: Vercel

Getting Started (Local Development)
Prerequisites
Make sure you have Node.js installed on your machine and a free Gemini API key from Google AI Studio.

1. Clone the repository
Open your terminal and run:
git clone [https://github.com/YOUR_USERNAME/ai-interview-prep.git](https://github.com/YOUR_USERNAME/ai-interview-prep.git)
cd ai-interview-prep

2. Install dependencies
Run the following command:
npm install
(Note: If you encounter an install-scripts warning regarding @google/genai or protobufjs, run npm install-scripts approve @google/genai to resolve it).

3. Set up Environment Variables
Create a file named .env in the root of the project (at the same level as package.json) and add your Gemini API key:
VITE_GEMINI_API_KEY=your_api_key_here

4. Start the development server
Run the following command:
npm run dev
Open http://localhost:5173 in your browser to view the application.

 Deployment
1. This project is optimized for deployment on Vercel.

2. Import the repository into your Vercel dashboard.

3. Add VITE_GEMINI_API_KEY to the Environment Variables section in the Vercel deployment settings.

Click Deploy!

Design Philosophy
The UI was styled to reflect the DJSCE ECELL brand—incorporating the signature deep orange and yellow gradients, alongside a subtle geometric background pattern to represent the "right brain" creativity of the logo.

How to save this as a Doc:

1. Highlight the text from the top title down to the bottom paragraph.

2. Press Ctrl + C (or Cmd + C on Mac) to copy.

3. Open a blank Microsoft Word document or Google Doc.

4. Press Ctrl + V (or Cmd + V on Mac) to paste.

4. Save the file
