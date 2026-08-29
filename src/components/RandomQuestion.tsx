'use client';

import { useState } from 'react';
import type { QuizQuestion } from '../types/study';

export function RandomQuestion({ question, onClose }: { question: QuizQuestion; onClose: () => void }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="random-overlay" role="dialog" aria-modal="true" aria-label="랜덤 한 문제">
      <div className="random-dialog">
        <div className="random-top"><span>RANDOM QUESTION</span><button onClick={onClose} aria-label="닫기">×</button></div>
        <h2>{question.prompt}</h2>
        {question.options && <ul>{question.options.map((option) => <li key={option}>{option}</li>)}</ul>}
        {revealed ? (
          <div className="random-answer"><strong>정답 · {question.answer}</strong><p>{question.explanation}</p></div>
        ) : <button className="primary-action wide" onClick={() => setRevealed(true)}>정답 보기</button>}
      </div>
    </div>
  );
}
