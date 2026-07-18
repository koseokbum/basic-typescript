---
title: 2. 개발 환경 준비
---

# 개발 환경 준비

이 장에서는 TypeScript 코드를 작성하고 실행할 환경을 만듭니다. 필요한 것은 세 가지입니다 — **Node.js**, **TypeScript 컴파일러**, 그리고 **VS Code**.

:::tip[Python/R 사용자를 위해]
역할을 대응시켜 보면 이해가 빠릅니다.

| 역할 | Python | R | TypeScript |
|---|---|---|---|
| 런타임 | python | Rscript | **Node.js** |
| 패키지 관리자 | pip / uv | install.packages | **npm** |
| 프로젝트 설정 파일 | pyproject.toml | DESCRIPTION | **package.json** |
| 타입 검사기 | mypy, pyright (선택) | 없음 | **tsc** (필수에 가까움) |
| 브라우저 실험장 | — | webr | **TS Playground** |

`npm`은 Node.js에 포함되어 있어 따로 설치할 필요가 없습니다.
:::

## Node.js 확인

터미널에서 버전을 확인합니다. v18 이상이면 충분합니다.

```bash
node --version
# v24.14.0  (예시)
```

설치되어 있지 않다면 [Node.js 공식 다운로드 페이지](https://nodejs.org/en/download)에서 LTS 버전을 설치하세요.

## 프로젝트 만들기와 TypeScript 설치

TypeScript는 언어이자 **npm 패키지**입니다. 프로젝트 폴더를 만들고 개발 의존성으로 설치합니다.

```bash
mkdir ts-practice && cd ts-practice
npm init -y                        # package.json 생성
npm install --save-dev typescript  # TypeScript 컴파일러 설치
```

설치 확인:

```bash
npx tsc --version
# Version 7.0.2  (예시)
```

`npx <명령>`은 프로젝트에 설치된 패키지의 실행 파일을 찾아 실행합니다. Python에서 `uv run <명령>`으로 가상환경 안의 도구를 실행하는 것과 같은 감각입니다.

## tsconfig.json 만들기

프로젝트 루트에 TypeScript 설정 파일 `tsconfig.json`을 만듭니다. 공부 단계에서는 직접 이 정도만 적어 두면 충분합니다.

```json title="tsconfig.json"
{
  "compilerOptions": {
    "strict": true,
    "target": "es2022",
    "module": "nodenext",
    "skipLibCheck": true
  }
}
```

지금 기억할 것은 딱 하나 — **`"strict": true`**&#8203;입니다. 엄격 모드는 TypeScript의 안전장치를 모두 켜는 스위치이며, 처음 배울 때부터 켜고 배우는 것이 정석입니다. 각 옵션의 의미는 12장에서 차근차근 다룹니다.

참고로 `npx tsc --init` 명령으로 공식 추천 설정 파일을 자동 생성할 수도 있습니다. 최근 버전은 `strict`에 더해 몇 가지 추가 엄격 옵션(`noUncheckedIndexedAccess` 등)까지 켠 파일을 만들어 주는데, 좋은 설정이지만 처음에는 오류 메시지가 다소 어렵게 느껴질 수 있어 이 책에서는 위의 손으로 쓴 최소 설정을 기준으로 합니다.

## 실행 방법 두 가지

### 방법 1 — 정석: tsc로 컴파일 후 node로 실행

```bash
npx tsc            # tsconfig.json 기준으로 프로젝트 전체를 컴파일 → .js 생성
node app.js        # 실행
```

`npx tsc`는 `tsconfig.json`이 있는 폴더의 모든 `.ts` 파일을 검사·컴파일합니다. (참고: `npx tsc app.ts`처럼 파일명을 직접 주는 방식은 `tsconfig.json`을 **무시**하기 때문에, 설정 파일이 있는 프로젝트에서는 최근 버전이 오류로 막습니다. 파일명 없이 실행하는 것이 기본입니다.) 컴파일과 실행이 분리되어 있다는 것을 몸으로 익힐 수 있어, 처음 며칠은 이 방식을 권합니다.

### 방법 2 — 간편: tsx로 한 번에 실행

[`tsx`](https://tsx.is/)는 TypeScript 파일을 즉시 실행해 주는 도구입니다. Python에서 `python script.py` 하듯 쓸 수 있습니다.

```bash
npm install --save-dev tsx
npx tsx app.ts     # 컴파일 산출물 없이 바로 실행
```

:::caution[tsx는 타입 검사를 하지 않습니다]
`tsx`는 빠른 실행을 위해 타입 표기를 **지우기만 하고 검사하지 않습니다**. 타입 오류가 있어도 그냥 실행됩니다. 타입 검사는 에디터(VS Code)가 실시간으로 해 주는 것을 보거나, `npx tsc --noEmit`(검사만 하고 파일은 안 만듦)으로 직접 확인하세요. "실행은 tsx, 검사는 tsc와 에디터" — 이 조합이 실무에서도 흔한 패턴입니다.
:::

## VS Code 설정

VS Code는 TypeScript를 만든 Microsoft의 에디터답게, **설치만 하면 TypeScript 지원이 내장**되어 있습니다. 별도 확장 없이 다음이 바로 동작합니다.

- 타입 오류에 빨간 밑줄 (저장하지 않아도 실시간)
- 변수에 마우스를 올리면 추론된 타입 표시
- 자동 완성과 함수 시그니처 안내

추가로 켜 두면 좋은 설정 하나: 명령 팔레트(`Cmd+Shift+P`)에서 "Preferences: Open Settings (JSON)"을 열고 다음을 추가하면 저장할 때 자동으로 import가 정리됩니다.

```json
{
  "editor.codeActionsOnSave": {
    "source.organizeImports": "explicit"
  }
}
```

## TypeScript Playground

설치가 귀찮거나, 짧은 실험을 하고 싶거나, 다른 사람에게 코드를 공유하고 싶을 때는 브라우저에서 [TypeScript Playground](https://www.typescriptlang.org/play)를 쓰세요.

- 왼쪽에 TS 코드를 쓰면 오른쪽에 컴파일된 JS가 실시간으로 보입니다 — **타입이 지워지는 과정**을 눈으로 확인하기에 최고의 도구입니다.
- 마우스 호버로 추론 타입 확인, 오류 표시 등 VS Code와 같은 경험을 제공합니다.
- 상단 "Share" 버튼으로 코드가 담긴 URL을 만들 수 있습니다. 이 책의 연습 문제도 Playground에서 풀 수 있습니다.

## 정리

- **Node.js + npm + typescript 패키지**가 기본 3종 세트입니다.
- `npx tsc --init`으로 만든 `tsconfig.json`에서 `"strict": true`를 확인하세요.
- 실행은 `tsc` + `node`(정석) 또는 `tsx`(간편), 타입 검사는 에디터와 `tsc --noEmit`.
- 가벼운 실험은 TypeScript Playground가 가장 빠릅니다.

## 더 읽어보기

- [공식 다운로드 안내](https://www.typescriptlang.org/download/) — npm 설치법과 에디터 지원 목록.
- [tsconfig Reference — strict](https://www.typescriptlang.org/tsconfig/#strict) — 엄격 모드가 켜는 검사 항목들.
- [The Basics — tsc, the TypeScript compiler](https://www.typescriptlang.org/docs/handbook/2/basic-types.html#tsc-the-typescript-compiler) — `tsc` 사용법을 처음부터 안내하는 핸드북 섹션.
- [tsx 공식 문서](https://tsx.is/) — Node.js에서 TypeScript를 바로 실행하는 도구.
