'use client';

import { useMemo, useState } from 'react';
import type { QuizQuestion } from '../types/study';
import { isAcceptedAnswer } from '../utils/storage';

export function QuizPanel({ questions }: { questions: QuizQuestion[] }) {
  const [pool, setPool] = useState(questions);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [answers, setAnswers] = useState<Record<string, { value: string; correct: boolean }>>({});
  const [finished, setFinished] = useState(false);
  const question = pool[index];
  const result = question ? answers[question.id] : undefined;
  const correctCount = useMemo(() => pool.filter((item) => answers[item.id]?.correct).length, [answers, pool]);
  const wrongQuestions = useMemo(() => pool.filter((item) => answers[item.id] && !answers[item.id].correct), [answers, pool]);

  const grade = (value: string) => {
    if (!question || result || !value.trim()) return;
    const correct = question.kind === 'ox' || question.kind === 'multiple'
      ? value === question.answer
      : isAcceptedAnswer(value, question.answer, question.acceptedAnswers);
    setAnswers((current) => ({ ...current, [question.id]: { value, correct } }));
    setInput(value);
  };

  const next = () => {
    if (index === pool.length - 1) setFinished(true);
    else {
      setIndex((value) => value + 1);
      setInput('');
    }
  };

  const restart = (onlyWrong: boolean) => {
    const nextPool = onlyWrong ? wrongQuestions : questions;
    if (!nextPool.length) return;
    setPool(nextPool);
    setIndex(0);
    setInput('');
    setFinished(false);
    if (onlyWrong) {
      const nextAnswers = { ...answers };
      nextPool.forEach((item) => delete nextAnswers[item.id]);
      setAnswers(nextAnswers);
    } else setAnswers({});
  };

  if (finished) {
    return (
      <section className="study-section">
        <div className="score-card">
          <p className="eyebrow">TEST COMPLETE</p>
          <h2>{correctCount} <span>/ {pool.length}</span></h2>
          <p>{correctCount === pool.length ? '완벽합니다. 이제 목차와 계산을 손으로 한 번 더 확인하세요.' : '틀린 문항의 해설을 읽고 바로 다시 풀어보세요.'}</p>
          <div className="score-bar"><span style={{ width: `${(correctCount / pool.length) * 100}%` }} /></div>
        </div>

        {wrongQuestions.length > 0 && (
          <div className="wrong-review">
            <h3>틀린 문제만 보기</h3>
            {wrongQuestions.map((item) => (
              <article key={item.id}><span>{kindLabel(item.kind)}</span><strong>{item.prompt}</strong><p>정답 · {item.answer}</p><small>{item.explanation}</small></article>
            ))}
          </div>
        )}

        <div className="trainer-controls">
          <button onClick={() => restart(false)}>전체 다시 풀기</button>
          {wrongQuestions.length > 0 && <button className="solid" onClick={() => restart(true)}>틀린 문제 다시 풀기</button>}
        </div>
      </section>
    );
  }

  return (
    <section className="study-section">
      <div className="section-heading">
        <div><p className="eyebrow">SELF TEST</p><h2>셀프 테스트</h2><p>선택 직후 해설이 표시됩니다. 단답·목차는 핵심어 기준 자동채점입니다.</p></div>
        <span>{index + 1} / {pool.length}</span>
      </div>

      <div className="quiz-progress"><span style={{ width: `${((index + (result ? 1 : 0)) / pool.length) * 100}%` }} /></div>

      <div className="quiz-card">
        <div className="quiz-kind">{kindLabel(question.kind)}</div>
        <h3>{question.prompt}</h3>

        {(question.kind === 'ox' || question.kind === 'multiple') && (
          <div className={`option-grid ${question.kind === 'ox' ? 'is-ox' : ''}`}>
            {question.options?.map((option, optionIndex) => {
              const isSelected = result?.value === option;
              const isAnswer = result && option === question.answer;
              return (
                <button
                  key={option}
                  disabled={Boolean(result)}
                  onClick={() => grade(option)}
                  className={`${isSelected ? 'is-selected' : ''} ${isAnswer ? 'is-answer' : ''}`}
                >
                  {question.kind === 'multiple' && <span>{optionIndex + 1}</span>}{option}
                </button>
              );
            })}
          </div>
        )}

        {(question.kind === 'blank' || question.kind === 'short' || question.kind === 'outline') && (
          <form onSubmit={(event) => { event.preventDefault(); grade(input); }} className="text-answer-form">
            {question.kind === 'outline' ? <textarea value={input} onChange={(event) => setInput(event.target.value)} disabled={Boolean(result)} rows={6} placeholder="목차를 직접 적어보세요." /> : <input value={input} onChange={(event) => setInput(event.target.value)} disabled={Boolean(result)} placeholder="답을 입력하세요." />}
            {!result && <button type="submit" disabled={!input.trim()}>채점하기</button>}
          </form>
        )}

        {result && (
          <div className={`quiz-feedback ${result.correct ? 'is-correct' : 'is-wrong'}`} role="status">
            <strong>{result.correct ? '정답입니다' : '다시 확인하세요'}</strong>
            {!result.correct && <p>정답 · {question.answer}</p>}
            <small>{question.explanation}</small>
          </div>
        )}

        {result && <button className="primary-action wide" onClick={next}>{index === pool.length - 1 ? '결과 보기' : '다음 문제'}</button>}
      </div>
    </section>
  );
}

function kindLabel(kind: QuizQuestion['kind']) {
  return ({ ox: 'O / X', multiple: '객관식', blank: '빈칸', short: '단답', outline: '논점 목차' } as const)[kind];
}
