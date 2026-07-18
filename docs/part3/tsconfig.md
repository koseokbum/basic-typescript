---
title: 12. tsconfig 이해하기
---

# tsconfig 이해하기

`tsconfig.json`은 TypeScript 컴파일러의 설정 파일입니다. 100개가 넘는 옵션이 있지만 대부분은 기본값으로 충분하고, **의미를 알아야 하는 것은 열 개 남짓**입니다. 이 장에서는 그 핵심만 추립니다.

## tsconfig.json의 역할

프로젝트 루트에 `tsconfig.json`이 있으면:

1. `npx tsc`(파일명 없이)만 실행해도 프로젝트 전체를 컴파일합니다.
2. VS Code가 이 설정을 읽어 **에디터의 실시간 검사에도 동일하게** 적용합니다.
3. "여기서부터가 TypeScript 프로젝트"라는 표식이 됩니다.

Python의 `pyproject.toml`, R 패키지의 `DESCRIPTION`에 해당하는 위상입니다.

## 출발점으로 좋은 설정

2장에서 손으로 만들었던 파일을 조금 더 갖춰 봅시다. 현대 Node.js 프로젝트의 무난한 출발점입니다.

```json title="tsconfig.json"
{
  "compilerOptions": {
    "strict": true,
    "target": "es2022",
    "module": "nodenext",
    "outDir": "dist",
    "sourceMap": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

하나씩 봅니다.

## strict — 안전장치 총괄 스위치

가장 중요한 옵션입니다. `strict: true`는 여러 검사를 한꺼번에 켭니다. 대표적으로:

- **noImplicitAny** — 타입을 추론할 수 없어 조용히 `any`가 되는 것을 오류로(4장).
- **strictNullChecks** — `null`/`undefined`를 다른 타입과 엄격히 분리(7장).

이 책의 모든 설명은 `strict: true`를 전제로 했습니다. **끄고 배우면 반쪽짜리 TypeScript를 배우는 것**이니, 새 프로젝트에서는 무조건 켠다고 기억하세요. (기존 JS 프로젝트를 옮길 때만 단계적으로 켜는 전략을 씁니다.)

## target — 어떤 시대의 JS로 변환할까

컴파일 결과물이 따라야 할 JavaScript 버전입니다.

```json
"target": "es2022"
```

JavaScript는 매년 새 문법이 추가됩니다(ES2015, ES2016, ...). 오래된 브라우저는 새 문법을 모르므로, `target`을 낮추면 컴파일러가 새 문법을 옛 문법으로 풀어서 변환합니다. 예를 들어 `target: "es5"`면 화살표 함수가 `function`으로 바뀝니다. 요즘 Node.js와 브라우저는 최신 문법을 대부분 지원하므로 `es2022` 정도가 무난합니다.

## module — 모듈 코드를 어떤 방식으로

11장에서 본 `import`/`export`를 어떤 모듈 시스템으로 컴파일할지 정합니다.

```json
"module": "nodenext"
```

역사적 사정(CommonJS vs ES 모듈)이 얽혀 가장 헷갈리는 옵션인데, 기초 단계에서는 규칙으로 기억하면 됩니다 — **Node.js에서 실행할 코드는 `nodenext`**, 번들러(Vite 등)를 쓰는 프런트엔드 프로젝트는 **`esnext`**(대개 프레임워크가 미리 설정해 줍니다).

## outDir와 include — 어디서 읽어 어디에 쓸까

```json
"outDir": "dist",
"include": ["src"]
```

- `include: ["src"]` — `src/` 폴더의 `.ts` 파일들을 컴파일 대상으로.
- `outDir: "dist"` — 결과 `.js`를 `dist/` 폴더에 생성. 소스와 산출물이 섞이지 않습니다.

```text
ts-practice/
├── src/app.ts          ← 작성하는 곳
├── dist/app.js         ← tsc가 만드는 곳 (git에는 안 올림)
├── package.json
└── tsconfig.json
```

## 알아 두면 좋은 나머지

- `"sourceMap": true` — `.js`와 원본 `.ts`의 대응표를 만들어, 디버거와 오류 스택이 **TS 파일의 행 번호**를 가리키게 합니다.
- `"skipLibCheck": true` — `node_modules` 안 타입 선언 파일 검사를 건너뜁니다. 컴파일이 빨라지고, 남의 패키지 타입 충돌로 내 빌드가 깨지는 일을 막습니다. 관례적으로 켭니다.
- `"noEmit": true` — JS를 만들지 않고 **검사만** 합니다. tsx나 번들러가 실행/변환을 맡고 tsc는 검사만 하는 프로젝트에서 씁니다(`npx tsc --noEmit`처럼 명령에서 켤 수도 있습니다 — 2장에서 이미 썼지요).

:::tip[프레임워크가 만들어 주는 tsconfig]
Vite, Next.js 등으로 프로젝트를 생성하면 그에 맞는 `tsconfig.json`이 자동으로 만들어집니다. 실무에서 이 파일을 처음부터 직접 쓰는 일은 드뭅니다. 목표는 **생성된 설정을 읽고 이해할 수 있는 것**이지, 외워서 쓰는 것이 아닙니다.
:::

## 연습 문제

1. 연습 프로젝트를 위의 `src`/`dist` 구조로 바꾸고, `npx tsc` 실행 후 `dist/`에 결과물이 생기는지 확인하세요.
2. `"target"`을 `"es5"`로 바꾸고 화살표 함수가 어떻게 변환되는지 `dist/`에서 확인해 보세요. (확인 후 되돌리기)
3. [Playground의 TS Config 메뉴](https://www.typescriptlang.org/play)에서 `strictNullChecks`를 껐다 켜며 7장의 `null` 예제가 어떻게 달라지는지 실험해 보세요.

## 정리

- `tsconfig.json`은 컴파일러와 에디터가 함께 쓰는 프로젝트 설정입니다.
- **strict는 무조건 켜기.** 이것 하나가 학습 품질을 좌우합니다.
- `target` = 결과물의 JS 버전, `module` = 모듈 방식(Node는 `nodenext`), `include`/`outDir` = 입출력 폴더.
- 프레임워크가 생성해 주는 설정을 **읽을 수 있으면** 기초 단계 목표 달성입니다.

## 더 읽어보기

- [tsconfig Reference — strict](https://www.typescriptlang.org/tsconfig/#strict) — strict가 켜는 개별 옵션 목록.
- [tsconfig Reference — target](https://www.typescriptlang.org/tsconfig/#target) · [module](https://www.typescriptlang.org/tsconfig/#module) — 두 핵심 옵션의 선택지들.
- [The TSConfig Cheat Sheet (Total TypeScript)](https://www.totaltypescript.com/tsconfig-cheat-sheet) — 상황별 추천 설정을 한 장으로 정리한 유명한 치트시트.
- [Modules — Choosing Compiler Options](https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html) — 실행 환경별 module 설정 공식 가이드(심화).
