import { GoogleGenAI } from '@google/genai';

// Initialize the SDK using the environment variable
const ai = new GoogleGenAI({ 
  apiKey: import.meta.env.VITE_GEMINI_API_KEY 
});

// We use a fast, modern model for general text tasks
const MODEL_NAME = 'gemini-3.6-flash';

export async function generateQuestions(userInfo) {
  const prompt = `You are an expert technical interviewer. Based on the following candidate profile, generate exactly 5 relevant and challenging job interview questions tailored to their role and experience level. Return ONLY the 5 questions, each on a new line, without any numbering, bullet points, or extra text.
  
Candidate Name: ${userInfo.fullName}
Role: ${userInfo.role}
Years of Experience: ${userInfo.experience}
Skills: ${userInfo.skills}`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    
    // Split the text response by newlines and clean up empty strings
    return response.text.split('\n').filter(q => q.trim().length > 0).slice(0, 5);
  } catch (error) {
    console.error("Error generating questions:", error);
    throw new Error("Failed to generate questions.");
  }
}

export async function fetchIdealAnswer(question, userInfo) {
  const prompt = `You are an expert technical interviewer. Provide a concise, highly professional, and accurate ideal answer to the following interview question. The answer should be tailored to someone interviewing for a ${userInfo.role} role with ${userInfo.experience} years of experience and skills in ${userInfo.skills}. Do not include introductory text, just the answer.

Question: "${question}"`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating answer:", error);
    throw new Error("Failed to load the answer.");
  }
}