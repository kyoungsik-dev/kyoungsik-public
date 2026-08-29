'use client';

import { useEffect, useState } from 'react';

export function usePersistentSet(key: string) {
  const [values, setValues] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(key);
        if (saved) setValues(new Set(JSON.parse(saved) as string[]));
      } catch {
        // 손상된 브라우저 저장값은 빈 상태로 안전하게 무시한다.
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(key, JSON.stringify([...values]));
  }, [hydrated, key, values]);

  const toggle = (id: string) => {
    setValues((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const clear = () => setValues(new Set());

  return { values, toggle, clear, hydrated };
}

export function normalizeAnswer(value: string) {
  return value.toLowerCase().replace(/[\s·,./:;()\[\]{}'"“”‘’_-]/g, '');
}

export function isAcceptedAnswer(input: string, answer: string, accepted: string[] = []) {
  const normalizedInput = normalizeAnswer(input);
  if (!normalizedInput) return false;
  const candidates = [answer, ...accepted].map(normalizeAnswer);
  return candidates.some((candidate) =>
    normalizedInput === candidate ||
    (normalizedInput.length >= 4 && candidate.includes(normalizedInput)) ||
    (candidate.length >= 4 && normalizedInput.includes(candidate)),
  );
}
