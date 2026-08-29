'use client';

import { useEffect, useMemo, useState } from 'react';
import { administrativeOutlinePrompts, administrativeTopics } from '../data/administrativeLitigation';
import { checklistItems } from '../data/checklists';
import { laborCalculations, laborTopics } from '../data/laborEconomics';
import { quizzes } from '../data/quizzes';
import type { SectionId, SubjectId } from '../types/study';
import { usePersistentSet } from '../utils/storage';
import { CalculationTrainer } from '../components/CalculationTrainer';
import { FinalChecklist } from '../components/FinalChecklist';
import { OutlineTrainer } from '../components/OutlineTrainer';
import { QuizPanel } from '../components/QuizPanel';
import { RandomQuestion } from '../components/RandomQuestion';
import { RecallDeck } from '../components/RecallDeck';
import { TopicCard } from '../components/TopicCard';

const subjects = {
  admin: { title: '행정쟁송법', short: '행쟁', description: '요건 → 법리 → 사안 포섭 → 결론', topics: administrativeTopics },
  labor: { title: '노동경제학', short: '노경', description: '공식 → 그래프 → 경제적 직관 → 계산', topics: laborTopics },
} as const;

const commonMenu: { id: SectionId; label: string }[] = [
  { id: 'topics', label: '예상 주제' },
  { id: 'memorize', label: '핵심 암기' },
  { id: 'quiz', label: '셀프 테스트' },
  { id: 'checklist', label: '최종 체크' },
];

export function WorkbookApp() {
  const [subject, setSubject] = useState<SubjectId>('admin');
  const [section, setSection] = useState<SectionId>('topics');
  const [cramMode, setCramMode] = useState(false);
  const [unknownOnly, setUnknownOnly] = useState(false);
  const [randomIndex, setRandomIndex] = useState<number | null>(null);
  const [dark, setDark] = useState(false);
  const completed = usePersistentSet('dday-workbook-completed-v1');
  const unknown = usePersistentSet('dday-workbook-unknown-v1');
  const checked = usePersistentSet('dday-workbook-checklist-v1');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem('dday-workbook-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDark(saved ? saved === 'dark' : prefersDark);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    window.localStorage.setItem('dday-workbook-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const current = subjects[subject];
  const subjectCompleted = current.topics.filter((topic) => completed.values.has(topic.id)).length;
  const subjectChecklist = checklistItems.filter((item) => item.subject === subject);
  const currentQuiz = quizzes[subject];

  const menu = useMemo(() => {
    const inserted = subject === 'admin'
      ? { id: 'outline' as const, label: '목차 훈련' }
      : { id: 'calculations' as const, label: '계산 훈련' };
    return [commonMenu[0], commonMenu[1], inserted, commonMenu[2], commonMenu[3]];
  }, [subject]);

  const visibleTopics = current.topics.filter((topic) => {
    if (cramMode && topic.priority !== 'A+' && topic.priority !== 'A') return false;
    if (unknownOnly && !unknown.values.has(topic.id)) return false;
    return true;
  });
  const standardTopics = visibleTopics.filter((topic) => !topic.recent);
  const recentTopics = visibleTopics.filter((topic) => topic.recent);

  const chooseSubject = (next: SubjectId) => {
    setSubject(next);
    if ((next === 'admin' && section === 'calculations') || (next === 'labor' && section === 'outline')) setSection('topics');
    setUnknownOnly(false);
    setRandomIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chooseSection = (next: SectionId) => {
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetStudy = () => {
    if (!window.confirm('암기 완료, 모름 표시, 최종 체크 상태를 모두 초기화할까요?')) return;
    completed.clear();
    unknown.clear();
    checked.clear();
    setUnknownOnly(false);
  };

  const pickRandom = () => setRandomIndex(Math.floor(Math.random() * currentQuiz.length));

  return (
    <main className={`workbook-shell subject-${subject}`}>
      <header className="site-header">
        <div className="header-inner">
          <div className="topline">
            <p>D-DAY FINAL NOTE</p>
            <div className="top-actions">
              <button onClick={() => setDark((value) => !value)} aria-label={dark ? '라이트 모드로 전환' : '다크 모드로 전환'}>{dark ? '라이트' : '다크'}</button>
              <button className={cramMode ? 'is-active' : ''} onClick={() => setCramMode((value) => !value)}>{cramMode ? '벼락치기 ON' : '20분 벼락치기'}</button>
            </div>
          </div>

          <div className="hero-copy">
            <p>행정쟁송법 · 노동경제학 시험 직전 최종점검</p>
            <h1>공인노무사 2차<br />D-Day 워크북</h1>
          </div>

          <div className="subject-switch" role="tablist" aria-label="과목 선택">
            {(Object.keys(subjects) as SubjectId[]).map((id) => (
              <button key={id} role="tab" aria-selected={subject === id} onClick={() => chooseSubject(id)}>
                <span>{subjects[id].short}</span>{subjects[id].title}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="sticky-nav-wrap">
        <nav className="study-nav" aria-label="학습 메뉴">
          {menu.map((item) => <button key={item.id} className={section === item.id ? 'is-active' : ''} onClick={() => chooseSection(item.id)}>{item.label}</button>)}
        </nav>
      </div>

      <div className="workbook-main">
        <section className="progress-panel">
          <div>
            <span className="subject-dot" />
            <p>오늘의 진도</p>
            <strong>{current.title} {subjectCompleted} / {current.topics.length} 완료</strong>
          </div>
          <div className="progress-right">
            <div className="progress-track"><span style={{ width: `${(subjectCompleted / current.topics.length) * 100}%` }} /></div>
            <p>{current.description}</p>
          </div>
        </section>

        <div className="quick-actions" aria-label="빠른 기능">
          <button onClick={pickRandom}>랜덤 한 문제</button>
          <button className={unknownOnly ? 'is-active' : ''} onClick={() => setUnknownOnly((value) => !value)} disabled={section !== 'topics'}>
            {unknownOnly ? `모름 ${visibleTopics.length}개 보는 중` : `모르는 것만 보기 (${current.topics.filter((topic) => unknown.values.has(topic.id)).length})`}
          </button>
          <button className="reset-button" onClick={resetStudy}>공부 초기화</button>
        </div>

        {cramMode && (
          <div className="cram-banner"><strong>20분 벼락치기 모드</strong><span>A+와 A 주제만 압축해 보여줍니다.</span><button onClick={() => setCramMode(false)}>해제</button></div>
        )}

        {section === 'topics' && (
          <section className="study-section">
            <div className="section-heading">
              <div><p className="eyebrow">EXPECTED TOPICS</p><h2>{cramMode ? '최우선 압축 주제' : '예상 주제'}</h2><p>핵심 질문에 먼저 답한 뒤 정답을 열고, 포인트와 목차를 점검하세요.</p></div>
              <span>{visibleTopics.length} topics</span>
            </div>

            {visibleTopics.length === 0 ? (
              <div className="empty-state"><strong>“모름”으로 표시한 카드가 없습니다.</strong><p>전체 보기로 돌아가 헷갈리는 카드에 모름 표시를 해보세요.</p><button onClick={() => setUnknownOnly(false)}>전체 주제 보기</button></div>
            ) : (
              <>
                <div className="topic-grid">{standardTopics.map((topic) => <TopicCard key={topic.id} topic={topic} completed={completed.values.has(topic.id)} unknown={unknown.values.has(topic.id)} onToggleCompleted={() => completed.toggle(topic.id)} onToggleUnknown={() => unknown.toggle(topic.id)} />)}</div>
                {recentTopics.length > 0 && (
                  <section className="recent-section">
                    <div className="recent-heading"><div><p className="eyebrow">LOWER PRIORITY REVIEW</p><h2>최근 출제되어 우선순위가 상대적으로 낮은 주제</h2></div><span>복습용</span></div>
                    <div className="topic-grid compact">{recentTopics.map((topic) => <TopicCard key={topic.id} topic={topic} completed={completed.values.has(topic.id)} unknown={unknown.values.has(topic.id)} onToggleCompleted={() => completed.toggle(topic.id)} onToggleUnknown={() => unknown.toggle(topic.id)} />)}</div>
                  </section>
                )}
              </>
            )}
          </section>
        )}

        {section === 'memorize' && <RecallDeck topics={current.topics} cramMode={cramMode} />}
        {section === 'outline' && subject === 'admin' && <OutlineTrainer prompts={administrativeOutlinePrompts} />}
        {section === 'calculations' && subject === 'labor' && <CalculationTrainer problems={laborCalculations} />}
        {section === 'quiz' && <QuizPanel key={`quiz-${subject}`} questions={currentQuiz} />}
        {section === 'checklist' && <FinalChecklist items={subjectChecklist} checked={checked.values} onToggle={checked.toggle} />}

        <footer><strong>시험장에서는 기억나는 문장보다, 빠지지 않는 구조가 점수를 만듭니다.</strong><p>이 워크북의 체크 상태는 현재 브라우저에만 저장됩니다.</p></footer>
      </div>

      {randomIndex !== null && <RandomQuestion key={`${subject}-${randomIndex}`} question={currentQuiz[randomIndex]} onClose={() => setRandomIndex(null)} />}
    </main>
  );
}
