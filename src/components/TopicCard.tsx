'use client';

import { useState } from 'react';
import type { StudyTopic } from '../types/study';
import { EconomicGraph } from './EconomicGraph';

type Props = {
  topic: StudyTopic;
  completed: boolean;
  unknown: boolean;
  onToggleCompleted: () => void;
  onToggleUnknown: () => void;
};

export function TopicCard({ topic, completed, unknown, onToggleCompleted, onToggleUnknown }: Props) {
  const [revealed, setRevealed] = useState(false);

  return (
    <article id={topic.id} className={`topic-card ${completed ? 'is-complete' : ''}`}>
      <div className="topic-meta">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`priority priority-${topic.priority.replace('+', 'plus')}`}>{topic.priority}</span>
          {topic.recent && <span className="recent-badge">최근 출제됨 · 복습</span>}
        </div>
        <button
          type="button"
          className={`unknown-button ${unknown ? 'is-active' : ''}`}
          onClick={onToggleUnknown}
          aria-pressed={unknown}
        >
          {unknown ? '모름 표시됨' : '모름'}
        </button>
      </div>

      <h3>{topic.title}</h3>
      <p className="topic-summary">{topic.summary}</p>

      {topic.formulas && (
        <div className="formula-stack" aria-label="핵심 공식">
          {topic.formulas.map((formula) => <code key={formula}>{formula}</code>)}
        </div>
      )}

      {topic.graph && <EconomicGraph type={topic.graph} />}

      <div className="recall-prompt">
        <span>바로 회상</span>
        <strong>{topic.recallQuestions[0]?.prompt}</strong>
      </div>

      <button type="button" className="reveal-button" onClick={() => setRevealed((value) => !value)} aria-expanded={revealed}>
        {revealed ? '정답 접기' : topic.id === 'labor-monopsony' ? '왜 그런가?' : '정답 보기'} <span aria-hidden="true">{revealed ? '−' : '+'}</span>
      </button>

      {revealed && (
        <div className="answer-panel">
          <section>
            <p className="eyebrow">CORE POINTS</p>
            <h4>반드시 기억할 포인트</h4>
            <ul>{topic.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
          </section>

          <section>
            <p className="eyebrow">EXAM FORM</p>
            <h4>출제 가능한 형태</h4>
            <div className="tag-list">{topic.examForms.map((form) => <span key={form}>{form}</span>)}</div>
          </section>

          {topic.id === 'admin-nullity' && <NullityComparisonTable />}
          {topic.id === 'labor-discrimination' && <DiscriminationTable />}

          {topic.outline && (
            <section>
              <p className="eyebrow">ANSWER FRAME</p>
              <h4>답안을 쓸 때의 목차</h4>
              <ol className="outline-list">{topic.outline.map((item) => <li key={item}>{item}</li>)}</ol>
            </section>
          )}

          {topic.recallQuestions.slice(1).map((item) => (
            <section className="mini-case" key={item.prompt}>
              <strong>{item.prompt}</strong>
              <p>{item.answer}</p>
            </section>
          ))}
        </div>
      )}

      <label className="completion-row">
        <input type="checkbox" checked={completed} onChange={onToggleCompleted} />
        <span>{completed ? '암기 완료됨' : '이 주제 암기 완료'}</span>
      </label>
    </article>
  );
}

function NullityComparisonTable() {
  return (
    <section>
      <p className="eyebrow">COMPARE</p>
      <h4>취소소송과 비교</h4>
      <div className="table-scroll">
        <table>
          <thead><tr><th>구분</th><th>취소소송</th><th>무효등확인소송</th></tr></thead>
          <tbody>
            <tr><th>하자의 정도</th><td>위법한 처분의 취소</td><td>중대·명백한 하자 등 효력 유무 확인</td></tr>
            <tr><th>제소기간</th><td>안 날 90일 / 있은 날 1년</td><td>제한 없음</td></tr>
            <tr><th>행정심판 전치</th><td>법률상 특별규정 시</td><td>원칙적으로 적용 없음</td></tr>
            <tr><th>이익</th><td>취소를 구할 법률상 이익</td><td>확인을 구할 법률상 이익</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DiscriminationTable() {
  return (
    <section>
      <p className="eyebrow">COMPARE</p>
      <h4>두 차별 이론 비교</h4>
      <div className="table-scroll">
        <table>
          <thead><tr><th>구분</th><th>Becker 기호적 차별</th><th>통계적 차별</th></tr></thead>
          <tbody>
            <tr><th>출발점</th><td>차별적 선호</td><td>생산성 정보 불완전</td></tr>
            <tr><th>판단 방식</th><td>비용을 w(1+d)로 인식</td><td>집단 평균을 개인에게 적용</td></tr>
            <tr><th>경쟁 효과</th><td>차별기업의 비용 불리 가능</td><td>정보 문제가 지속되면 존속 가능</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
