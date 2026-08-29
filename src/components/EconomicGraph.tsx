'use client';

import { useEffect, useRef } from 'react';
import type { GraphType } from '../types/study';

const descriptions: Record<GraphType, string> = {
  'minimum-wage': '우하향 노동수요와 우상향 노동공급, 균형임금 위 최저임금에서 노동수요량과 노동공급량 사이에 실업이 표시된 그래프',
  monopsony: '우상향 노동공급, 그 위의 한계요소비용, 우하향 한계수입생산 곡선과 수요독점 고용·임금이 표시된 그래프',
  'compensating-wage': '직무 위험이 커질수록 근로자가 요구하는 임금이 높아지는 보상임금격차 그래프',
};

export function EconomicGraph({ type }: { type: GraphType }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const host = canvas.parentElement;
    if (!host) return;

    const draw = () => {
      const width = Math.max(300, host.clientWidth);
      const height = 260;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);

      const styles = getComputedStyle(canvas);
      const ink = styles.getPropertyValue('--ink').trim() || '#20211e';
      const muted = styles.getPropertyValue('--muted').trim() || '#6c6d67';
      const line = styles.getPropertyValue('--line').trim() || '#dedfd8';
      const accent = styles.getPropertyValue('--graph').trim() || '#334c43';
      const x0 = 48;
      const y0 = 218;
      const right = width - 24;
      const top = 22;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.font = '600 11px Pretendard, sans-serif';
      ctx.fillStyle = muted;
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i += 1) {
        const y = y0 - ((y0 - top) / 5) * i;
        ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(right, y); ctx.stroke();
      }
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0, y0); ctx.lineTo(right, y0); ctx.stroke();
      ctx.fillText('임금', 12, 26);
      ctx.fillText('노동량', right - 25, 243);

      const linePath = (x1: number, y1: number, x2: number, y2: number, color = ink, widthValue = 2.4) => {
        ctx.strokeStyle = color; ctx.lineWidth = widthValue; ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      };
      const dashed = (x1: number, y1: number, x2: number, y2: number) => {
        ctx.strokeStyle = muted; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
      };
      const dot = (x: number, y: number) => {
        ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
      };

      if (type === 'minimum-wage') {
        const left = x0 + 24; const xEnd = right - 14;
        linePath(left, top + 22, xEnd, y0 - 18, accent);
        linePath(left, y0 - 22, xEnd, top + 36, ink);
        const eqX = left + (xEnd - left) * 0.5;
        const eqY = top + 22 + (y0 - 40 - top) * 0.5;
        const minY = eqY - 44;
        const ldX = left + ((minY - (top + 22)) / ((y0 - 18) - (top + 22))) * (xEnd - left);
        const lsX = left + (((y0 - 22) - minY) / ((y0 - 22) - (top + 36))) * (xEnd - left);
        dashed(x0, eqY, eqX, eqY); dashed(eqX, eqY, eqX, y0);
        linePath(x0, minY, right - 6, minY, '#a55f3b', 2);
        dashed(ldX, minY, ldX, y0); dashed(lsX, minY, lsX, y0);
        dot(eqX, eqY);
        ctx.fillStyle = accent; ctx.fillText('D', xEnd - 2, y0 - 12);
        ctx.fillStyle = ink; ctx.fillText('S', xEnd - 1, top + 30);
        ctx.fillStyle = muted; ctx.fillText('W*', 20, eqY + 4);
        ctx.fillStyle = '#a55f3b'; ctx.fillText('Wmin', 8, minY + 4);
        ctx.fillStyle = muted; ctx.fillText('Ld', ldX - 7, y0 + 17); ctx.fillText('Ls', lsX - 6, y0 + 17);
        ctx.strokeStyle = '#a55f3b'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(ldX, minY - 10); ctx.lineTo(lsX, minY - 10); ctx.moveTo(ldX, minY - 14); ctx.lineTo(ldX, minY - 6); ctx.moveTo(lsX, minY - 14); ctx.lineTo(lsX, minY - 6); ctx.stroke();
        ctx.fillStyle = '#a55f3b'; ctx.textAlign = 'center'; ctx.fillText('실업', (ldX + lsX) / 2, minY - 17); ctx.textAlign = 'start';
      }

      if (type === 'monopsony') {
        const left = x0 + 26; const xEnd = right - 12;
        linePath(left, y0 - 28, xEnd, top + 50, ink);
        linePath(left, y0 - 28, xEnd - 70, top + 22, '#a55f3b');
        linePath(left, top + 44, xEnd, y0 - 26, accent);
        const lmX = left + (xEnd - left) * 0.37;
        const mfcY = y0 - 28 - (lmX - left) * ((y0 - 28 - (top + 22)) / (xEnd - 70 - left));
        const wageY = y0 - 28 - (lmX - left) * ((y0 - 28 - (top + 50)) / (xEnd - left));
        const lcX = left + (xEnd - left) * 0.53;
        dashed(lmX, mfcY, lmX, y0); dashed(x0, wageY, lmX, wageY); dashed(lcX, top + 118, lcX, y0);
        dot(lmX, mfcY);
        ctx.fillStyle = '#a55f3b'; ctx.fillText('MFC', xEnd - 67, top + 18);
        ctx.fillStyle = ink; ctx.fillText('S', xEnd - 7, top + 44);
        ctx.fillStyle = accent; ctx.fillText('MRPL', xEnd - 27, y0 - 16);
        ctx.fillStyle = muted; ctx.fillText('wm', 20, wageY + 4); ctx.fillText('Lm', lmX - 8, y0 + 17); ctx.fillText('Lc', lcX - 7, y0 + 17);
      }

      if (type === 'compensating-wage') {
        ctx.fillText('직무 위험', right - 38, 243);
        ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.beginPath();
        for (let i = 0; i <= 100; i += 1) {
          const t = i / 100;
          const x = x0 + 18 + t * (right - x0 - 40);
          const y = y0 - 28 - (t * t * 120 + t * 25);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const safeX = x0 + 95; const riskyX = right - 75;
        const safeY = y0 - 28 - (0.25 * 0.25 * 120 + 0.25 * 25);
        const riskyY = y0 - 28 - (0.8 * 0.8 * 120 + 0.8 * 25);
        dashed(safeX, safeY, safeX, y0); dashed(x0, safeY, safeX, safeY);
        dashed(riskyX, riskyY, riskyX, y0); dashed(x0, riskyY, riskyX, riskyY);
        ctx.fillStyle = muted; ctx.fillText('안전', safeX - 10, y0 + 17); ctx.fillText('위험', riskyX - 10, y0 + 17);
        ctx.fillStyle = accent; ctx.fillText('요구임금곡선', right - 90, top + 34);
        ctx.fillStyle = '#a55f3b'; ctx.textAlign = 'center'; ctx.fillText('보상임금격차', x0 + 42, (safeY + riskyY) / 2); ctx.textAlign = 'start';
      }
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(host);
    return () => observer.disconnect();
  }, [type]);

  return (
    <figure className="graph-card" aria-label={descriptions[type]}>
      <canvas ref={ref} role="img" aria-label={descriptions[type]} />
      <figcaption>{descriptions[type]}</figcaption>
    </figure>
  );
}
