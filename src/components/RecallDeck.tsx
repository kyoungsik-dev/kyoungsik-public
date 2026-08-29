'use client';

import { useMemo, useState } from 'react';
import type { StudyTopic } from '../types/study';

export function RecallDeck({ topics, cramMode }: { topics: StudyTopic[]; cramMode: boolean }) {
  const cards = useMemo(() => {
    const source = cramMode ? topics.filter((topic) => topic.priority === 'A+' || topic.priority === 'A') : topics;
    return source.flatMap((topic) => topic.recallQuestions.map((item, index) => ({
      id: `${topic.id}-${index}`,
      topic: topic.title,
      priority: topic.priority,
      ...item,
    })));
  }, [topics, cramMode]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const safeIndex = cards.length ? index % cards.length : 0;
  const card = cards[safeIndex];

  const move = (amount: number) => {
    setIndex((current) => (current + amount + cards.length) % cards.length);
    setRevealed(false);
  };

  if (!card) return null;

  return (
    <section className="study-section">
      <div className="section-heading">
        <div><p className="eyebrow">ACTIVE RECALL</p><h2>핵심 암기 플래시카드</h2><p>답을 읽기 전에 10초간 소리 내어 말해보세요.</p></div>
        <span>{safeIndex + 1} / {cards.length}</span>
      </div>

      <div className={`flashcard ${revealed ? 'is-revealed' : ''}`}>
        <div className="flashcard-top"><span className={`priority priority-${card.priority.replace('+', 'plus')}`}>{card.priority}</span><span>{card.topic}</span></div>
        <p className="flashcard-label">QUESTION</p>
        <h3>{card.prompt}</h3>
        {revealed ? (
          <div className="flashcard-answer"><p className="flashcard-label">ANSWER</p><p>{card.answer}</p></div>
        ) : (
          <button className="primary-action" onClick={() => setRevealed(true)}>정답 보기</button>
        )}
      </div>

      <div className="trainer-controls">
        <button onClick={() => move(-1)}>이전</button>
        <button onClick={() => { setIndex(Math.floor(Math.random() * cards.length)); setRevealed(false); }}>무작위 섞기</button>
        <button onClick={() => move(1)}>다음</button>
      </div>
    </section>
  );
}
