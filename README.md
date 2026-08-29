# 공인노무사 2차 D-Day 워크북

## 실행 방법

```bash
npm install
npm run dev
```

정적 결과물은 `npm run build` 후 `out/`에 생성됩니다. `main` 브랜치에 올리면 포함된 GitHub Pages 워크플로가 자동으로 배포합니다.

## 프로젝트 구조

- `app/`: 페이지 진입점, 메타데이터, 전역 스타일
- `src/app/`: 워크북 화면과 전역 상태
- `src/components/`: 카드, 그래프, 목차·계산 훈련, 퀴즈, 체크리스트
- `src/data/`: 행정쟁송법·노동경제학·퀴즈·체크리스트 정적 데이터
- `src/types/`: 콘텐츠 타입
- `src/utils/`: 브라우저 저장과 정답 판정 도구

## 콘텐츠 추가 방법

`src/data/administrativeLitigation.ts` 또는 `src/data/laborEconomics.ts`의 배열에 `StudyTopic` 형식의 객체를 추가합니다. 퀴즈는 `src/data/quizzes.ts`, 계산 문제는 `laborCalculations`, 최종 체크 항목은 `src/data/checklists.ts`에 같은 방식으로 추가합니다.
