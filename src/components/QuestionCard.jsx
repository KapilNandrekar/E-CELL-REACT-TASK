import { useState, useRef } from 'react';
import { fetchIdealAnswer } from '../api/gemini';

export default function QuestionCard({ question, userInfo, className }) {
  const [answer, setAnswer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isShowingAnswer, setIsShowingAnswer] = useState(false);
  const answerRef = useRef(null);

  const handleGetAnswer = async (e) => {
    // Only fetch if we don't have an answer or are not already loading
    if (isLoading) return; 
    
    // Add ripple effect for visual feedback
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${e.clientX - (button.offsetLeft + radius)}px`;
    ripple.style.top = `${e.clientY - (button.offsetTop + radius)}px`;
    ripple.classList.add('button-ripple');
    button.appendChild(ripple);
    // Remove ripple after animation
    setTimeout(() => { ripple.remove(); }, 600); 

    if (answer) {
      setIsShowingAnswer(true);
      return; 
    }
    
    setIsLoading(true);
    try {
      const result = await fetchIdealAnswer(question, userInfo);
      setAnswer(result);
      // Short delay for better UX flow after generating
      setTimeout(() => { setIsShowingAnswer(true); }, 50); 
    } catch (error) {
      setAnswer("Sorry, couldn't load the answer at this time.");
      setTimeout(() => { setIsShowingAnswer(true); }, 50);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`card question-card ${className || ''}`}>
      <p className="question-text">{question}</p>
      
      {!isShowingAnswer && (
        <button onClick={handleGetAnswer} disabled={isLoading} className="secondary-btn">
          {isLoading ? 'Thinking...' : 'Show Ideal Answer'}
        </button>
      )}

      {/* Answer box with animated reveal class */}
      <div 
        ref={answerRef}
        className={`answer-box ${isShowingAnswer ? 'answer-visible' : ''}`}
      >
        <strong>Suggested Ideal Answer:</strong>
        <p>{answer}</p>
      </div>
    </div>
  );
}