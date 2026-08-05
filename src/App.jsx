import { useState, useEffect } from 'react';
import InterviewForm from './components/InterviewForm';
import QuestionCard from './components/QuestionCard';
import { generateQuestions } from './api/gemini';
import logo from './assets/image.png'; // Make sure logo.png exists here
import './index.css';

export default function App() {
  const [userInfo, setUserInfo] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [visibleQuestions, setVisibleQuestions] = useState([]);

  const handleFormSubmit = async (data) => {
    setUserInfo(data);
    setIsGenerating(true);
    setQuestions([]); // Clear old questions if they submit again
    setVisibleQuestions([]); // Reset visible questions

    try {
      const generated = await generateQuestions(data);
      setQuestions(generated);
    } catch (error) {
      alert("Something went wrong. Check your API key and console.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Stagger question entry
  useEffect(() => {
    if (questions.length > 0) {
      const showQuestionsSequentially = async () => {
        for (let i = 0; i < questions.length; i++) {
          // A short pause between each question for a sequenced feel
          await new Promise(resolve => setTimeout(resolve, 100)); 
          setVisibleQuestions(prev => [...prev, questions[i]]);
        }
      };
      showQuestionsSequentially();
    }
  }, [questions]);

  return (
    <div className="app-layout">
      <header className="header">
        <img src={logo} alt="DJSCE ECELL Logo" className="header-logo" />
        <h1>Elevate Your Interview</h1>
        <p>Expert-level, AI-driven preparation designed by DJSCE ECELL for tomorrow's innovators. Step confidently into your future.</p>
      </header>

      <main className="main-content">
        <InterviewForm onSubmit={handleFormSubmit} isLoading={isGenerating} />
        
        <div className="questions-container">
          {visibleQuestions.length > 0 && <h2>Your Personalized Questions</h2>}
          {visibleQuestions.map((q, index) => (
            <QuestionCard 
              key={index} 
              question={q} 
              userInfo={userInfo} 
              className={`question-card card-visible card-stagger-${index + 1}`} 
            />
          ))}
        </div>
      </main>
    </div>
  );
}