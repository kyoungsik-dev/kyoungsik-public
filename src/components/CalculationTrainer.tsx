'use client';

import { useState } from 'react';
import type { CalculationProblem } from '../types/study';

export function CalculationTrainer({ problems }: { problems: CalculationProblem[] }) {
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState(0);
  const problem = problems[index];

  const selectProblem = (next: number) => {
    setIndex(next);
    setStage(0);
  };

  const label = stage === 0 ? '힌트 1 보기' : stage < problem.hints.length ? `힌트 ${stage + 1} 보기` : stage === problem.hints.length ? '풀이 보기' : '정답 보기';
  const maxStage = problem.hints.length + 2;

  return (
    <section className="study-section">
      <div className="section-heading">
        <div><p className="eyebrow">STEP BY STEP</p><h2>계산 훈련</h2><p>문제 → 힌트 → 풀이 → 정답 순서로 한 단계씩 여세요.</p></div>
        <span>{index + 1} / {problems.length}</span>
      </div>

      <div className="formula-reference">
        <span>MPL = ΔQ/ΔL</span><span>VMPL = P×MPL</span><span>MRPL = MR×MPL</span><span>고용: w = VMPL(MRPL)</span>
      </div>

      <div className="calculation-card">
        <div className="calculation-head">
          <div><span className="category-chip">{problem.category}</span><h3>{problem.title}</h3></div>
          <select value={index} onChange={(event) => selectProblem(Number(event.target.value))} aria-label="계산 문제 선택">
            {problems.map((item, itemIndex) => <option value={itemIndex} key={item.id}>{itemIndex + 1}. {item.category}</option>)}
          </select>
        </div>

        <div className="problem-block"><p className="eyebrow">PROBLEM</p><p>{problem.prompt}</p>{problem.given && <ul>{problem.given.map((item) => <li key={item}>{item}</li>)}</ul>}</div>

        {problem.hints.map((hint, hintIndex) => stage > hintIndex && (
          <div className="solution-step hint-step" key={hint}><span>힌트 {hintIndex + 1}</span><p>{hint}</p></div>
        ))}

        {stage > problem.hints.length && (
          <div className="solution-step"><span>풀이</span><ol>{problem.solution.map((item) => <li key={item}>{item}</li>)}</ol></div>
        )}

        {stage >= maxStage && (
          <div className="final-answer"><span>정답</span><strong>{problem.answer}</strong></div>
        )}

        {stage < maxStage && <button className="primary-action wide" onClick={() => setStage((value) => value + 1)}>{label}</button>}
      </div>

      <div className="trainer-controls">
        <button disabled={index === 0} onClick={() => selectProblem(index - 1)}>이전 문제</button>
        <button onClick={() => { setIndex(Math.floor(Math.random() * problems.length)); setStage(0); }}>랜덤 문제</button>
        <button disabled={index === problems.length - 1} onClick={() => selectProblem(index + 1)}>다음 문제</button>
      </div>
    </section>
  );
}
