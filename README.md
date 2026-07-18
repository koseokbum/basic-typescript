# 기초 튼튼 TypeScript

Python/R 사용자를 위한 TypeScript 기초 학습 자료. [Docusaurus](https://docusaurus.io/)로 만든 학습 사이트입니다.

**사이트**: https://koseokbum.github.io/basic-typescript/

## 구성

- **1부 — 시작하기**: TypeScript란, 개발 환경, 첫 프로그램
- **2부 — 타입 기초**: 기본 타입, 객체와 인터페이스, 함수 타입, 유니언과 내로잉
- **3부 — 한 걸음 더**: 클래스, 제네릭, 유틸리티 타입, 모듈, tsconfig
- **4부 — 다음 단계**: 비동기 프로그래밍, React를 향해, 읽을거리

## 로컬 개발

```bash
npm install
npm start          # 개발 서버 (localhost:3000)
npm run build      # 프로덕션 빌드
npm run serve      # 빌드 결과 로컬 확인
```

## 배포

`main` 브랜치에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 자동으로 GitHub Pages에 배포합니다.
