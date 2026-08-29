'use client';

import { useEffect, useState } from 'react';
import type { OutlinePrompt } from '../types/study';

export function OutlineTrainer({ prompts }: { prompts: OutlinePrompt[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [draft, setDraft] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [seconds, setSeconds] = useState<number | null>(null);
  const prompt = prompts[activeIndex];

  useEffect(() => {
    if (seconds === null || seconds <= 0) return;
    const timer = window.setTimeout(() => {
      if (seconds === 1) {
        setSeconds(0);
        setRevealed(true);
      } else setSeconds(seconds - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  const choose = (index: number, timer = false) => {
    setActiveIndex(index);
    setDraft('');
    setRevealed(false);
    setSeconds(timer ? 30 : null);
  };

  const startRandom = () => choose(Math.floor(Math.random() * prompts.length), true);

  return (
    <section className="study-section">
      <div className="section-heading">
        <div><p className="eyebrow">30 SECOND OUTLINE</p><h2>목차 훈련</h2><p>문제를 보고 쟁점-법리-포섭-결론의 뼈대를 먼저 적으세요.</p></div>
        <button className="timer-start" onClick={startRandom}>30초 랜덤 시작</button>
      </div>

      <div className="outline-trainer">
        <div className="outline-toolbar">
          <label>
            훈련 논점
            <select value={activeIndex} onChange={(event) => choose(Number(event.target.value))}>
              {prompts.map((item, index) => <option value={index} key={item.id}>{item.prompt.replace('에 관한 논점을 목차로 작성하시오.', '')}</option>)}
            </select>
          </label>
          {seconds !== null && <div className={`timer ${seconds <= 10 ? 'is-urgent' : ''}`}><span>남은 시간</span><strong>{String(seconds).padStart(2, '0')}</strong></div>}
        </div>

        <div className="prompt-paper">
          <p>QUESTION</p>
          <h3>{prompt.prompt}</h3>
        </div>

        <label className="draft-label">
          내 목차
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={'1. 문제의 소재\n2. ...\n3. ...'}
            rows={10}
          />
        </label>

        <button className="primary-action wide" onClick={() => { setRevealed(true); setSeconds(null); }}>모범 목차 보기</button>

        {revealed && (
          <div className="model-outline">
            <div><p className="eyebrow">ISSUE SPOTTER</p><p>{prompt.issueSpotter}</p></div>
            <div><p className="eyebrow">MODEL OUTLINE</p><ol>{prompt.outline.map((item) => <li key={item}>{item}</li>)}</ol></div>
            <p className="compare-note">내 답안에 빠진 대목을 표시하고, 같은 문제를 30초 모드로 한 번 더 써보세요.</p>
          </div>
        )}
      </div>
    </section>
  );
}
