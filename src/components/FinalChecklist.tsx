'use client';

import type { ChecklistItem } from '../types/study';

export function FinalChecklist({
  items,
  checked,
  onToggle,
}: {
  items: ChecklistItem[];
  checked: Set<string>;
  onToggle: (id: string) => void;
}) {
  const count = items.filter((item) => checked.has(item.id)).length;
  const percent = Math.round((count / items.length) * 100);

  return (
    <section className="study-section">
      <div className="section-heading">
        <div><p className="eyebrow">FINAL CHECK</p><h2>시험 직전 최종 체크</h2><p>설명을 보지 않고 말하거나 그릴 수 있을 때만 체크하세요.</p></div>
        <span>{count} / {items.length}</span>
      </div>
      <div className="checklist-progress"><div><span style={{ width: `${percent}%` }} /></div><strong>{percent}%</strong></div>
      <div className="final-checklist">
        {items.map((item, index) => (
          <label key={item.id} className={checked.has(item.id) ? 'is-checked' : ''}>
            <input type="checkbox" checked={checked.has(item.id)} onChange={() => onToggle(item.id)} />
            <span className="check-number">{String(index + 1).padStart(2, '0')}</span>
            <span>{item.label}</span>
          </label>
        ))}
      </div>
      <p className="final-note">체크되지 않은 항목만 메모지 한 장에 다시 써보면 마지막 20분의 우선순위가 됩니다.</p>
    </section>
  );
}
