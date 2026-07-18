---
title: 15. 읽을거리와 참고 자료
---

# 읽을거리와 참고 자료

기초를 다진 뒤 계속 성장하기 위한 자료들을 목적별로 정리했습니다. 전부 볼 필요는 없습니다 — 각 범주에서 자신에게 맞는 것 하나면 충분합니다.

## 공식 문서 — 늘 곁에 둘 것

| 자료 | 용도 |
|---|---|
| [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) | 언어 공식 교과서. 이 책의 각 장 "더 읽어보기"가 이곳의 섹션들입니다 |
| [TS for JS Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html) | 5분 요약본 — 전체 그림 복습용 |
| [Utility Types 레퍼런스](https://www.typescriptlang.org/docs/handbook/utility-types.html) | 10장에서 다룬(그리고 다루지 않은) 모든 유틸리티 타입 |
| [tsconfig Reference](https://www.typescriptlang.org/tsconfig/) | 옵션이 궁금할 때 찾아보는 사전 |
| [TypeScript Playground](https://www.typescriptlang.org/play) | 브라우저 실험실 — 코드 공유·설정 실험까지 |

핸드북에서 특히 여러 번 다시 읽게 되는 페이지들:

- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) — 기본 타입 총정리 (4~7장의 원전)
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — 내로잉 전체 기법
- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html) — 함수 타입 심화 (오버로드 등)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) — 제네릭 전체

## 책 — 체계적으로 깊어지기

O'Reilly 학습 플랫폼(Safari) 구독이 있다면 아래 모두 볼 수 있습니다.

**[Learning TypeScript](https://www.oreilly.com/library/view/learning-typescript/9781098110321/)** — Josh Goldberg, O'Reilly (2022)
: 지금 단계에서 가장 추천하는 책. 이 책과 같은 "기초부터 차근차근" 노선으로, JS를 알지만 TS는 처음인 독자를 위해 쓰였습니다. 각 장의 연습 문제가 좋습니다. 한국어판: 『러닝 타입스크립트』(한빛미디어). 저자의 무료 연습 사이트 [typescript-exercises](https://www.learningtypescript.com/)도 함께 활용하세요.

**[Effective TypeScript, 2nd Edition](https://www.oreilly.com/library/view/effective-typescript-2nd/9781098155056/)** — Dan Vanderkam, O'Reilly (2024)
: 기초를 뗀 뒤 읽는 "잘 쓰는 법" 책. 83개의 독립적인 항목으로 구성되어 조금씩 읽기 좋습니다. Python의 『Effective Python』과 같은 계열. 한국어판: 『이펙티브 타입스크립트』(인사이트, 1판 기준).

**[Programming TypeScript](https://www.oreilly.com/library/view/programming-typescript/9781492037644/)** — Boris Cherny, O'Reilly (2019)
: 타입 시스템의 원리를 깊게 파는 책. 출간이 오래되어 세부는 낡았지만 원리 설명은 여전히 유효합니다. 세 권 중 우선순위는 마지막.

## 온라인 강의·연습 — 손으로 익히기

| 자료 | 특징 |
|---|---|
| [Total TypeScript](https://www.totaltypescript.com/) (Matt Pocock) | 업계에서 가장 유명한 TS 학습 사이트. 무료 [Beginners TypeScript](https://www.totaltypescript.com/tutorials/beginners-typescript) 튜토리얼부터 시작하세요. 저자의 [TS 팁 영상들](https://www.youtube.com/@mattpocockuk)도 훌륭합니다 |
| [Execute Program — TypeScript](https://www.executeprogram.com/courses/typescript) | 간격 반복(spaced repetition) 방식의 인터랙티브 코스. 문법을 몸에 새기는 데 효과적 |
| [type-challenges](https://github.com/type-challenges/type-challenges) | 타입 시스템 퍼즐 모음. **제네릭까지 익힌 뒤** easy 문제부터. 중독성 주의 |
| [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/) (Basarat) | 무료 온라인 책. 특정 주제를 파고들 때 검색해서 읽는 용도로 좋음 |

## React로 넘어갈 때

14장에서 소개한 자료를 다시 모으면:

- [react.dev Learn](https://react.dev/learn) — React 공식 튜토리얼
- [react.dev — Using TypeScript](https://react.dev/learn/typescript) — 공식 TS 가이드
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/) — 상황별 타입 패턴 사전
- [Vite Getting Started](https://vite.dev/guide/) — `react-ts` 템플릿으로 시작

## 커뮤니티와 소식

- [TypeScript 공식 블로그](https://devblogs.microsoft.com/typescript/) — 새 버전 릴리스 노트. "무엇이 새로 생겼나"를 따라가는 가장 정확한 소스
- [r/typescript](https://www.reddit.com/r/typescript/) — 질문·토론
- [TypeScript GitHub 저장소](https://github.com/microsoft/TypeScript) — 언어 자체의 이슈·로드맵

## 추천 진행 순서

이 책을 마친 시점 기준으로:

1. **바로 다음** — Total TypeScript의 무료 Beginners 튜토리얼로 배운 내용을 손으로 복습
2. **1~2주** — 『Learning TypeScript』를 처음부터. 이 책에서 짧게 다룬 주제들이 깊어집니다
3. **병행** — 작은 스크립트를 TypeScript로 작성하는 습관 (데이터 정리, API 호출 등 — Python으로 하던 일을 TS로 한 번씩)
4. **그다음** — 14장의 로드맵대로 React로. 『Effective TypeScript』는 실전 코드를 쓰기 시작한 뒤에
