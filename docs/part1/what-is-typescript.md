---
title: 1. TypeScript란 무엇인가
---

# TypeScript란 무엇인가

## JavaScript 위에 얹은 타입

TypeScript는 Microsoft가 2012년에 공개한 언어로, 한 문장으로 요약하면 다음과 같습니다.

> **TypeScript = JavaScript + 정적 타입 시스템**

TypeScript는 JavaScript의 **상위 집합(superset)**&#8203;입니다. 문법적으로 올바른 JavaScript 코드는 (몇 가지 예외를 빼면) 그대로 유효한 TypeScript 코드입니다. 여러분이 이미 아는 JavaScript 지식은 하나도 버릴 것이 없고, 그 위에 "타입"이라는 층을 하나 더 얹는 것입니다.

```ts
// JavaScript — 이대로도 유효한 TypeScript입니다
let message = "Hello";

// TypeScript — 타입 표기(type annotation)를 추가할 수 있습니다
let greeting: string = "Hello";
```

`: string` 부분이 **타입 표기**입니다. "이 변수에는 문자열만 담겠다"는 선언이고, TypeScript 컴파일러가 이 약속이 지켜지는지 **코드를 실행하기 전에** 검사합니다.

```ts
let greeting: string = "Hello";
greeting = 42;
// 오류: Type 'number' is not assignable to type 'string'.
```

이 오류는 프로그램을 실행해서 발견한 것이 아닙니다. 코드를 작성하는 순간 에디터가, 그리고 컴파일하는 순간 컴파일러가 잡아 줍니다. 이것이 **정적 타입 검사(static type checking)**&#8203;의 핵심 가치입니다.

## 컴파일이라는 과정

Python과 R은 소스 코드를 인터프리터가 바로 실행합니다. TypeScript는 한 단계가 더 있습니다. 브라우저와 Node.js는 TypeScript를 직접 이해하지 못하므로, TypeScript 컴파일러(`tsc`)가 타입을 검사한 뒤 **타입 표기를 지운 JavaScript**를 만들어 냅니다.

```text
    작성                 컴파일(tsc)               실행
app.ts (TypeScript) ──▶ 타입 검사 + 변환 ──▶ app.js (JavaScript) ──▶ Node.js / 브라우저
```

중요한 사실 두 가지:

1. **타입은 실행 시점에 존재하지 않습니다.** 컴파일 결과물인 JavaScript에는 `: string` 같은 표기가 모두 지워져 있습니다. 타입은 개발 단계에서만 활약하는 안전망입니다. 이를 **타입 소거(type erasure)**&#8203;라고 부릅니다.
2. **타입 검사와 변환은 별개입니다.** 타입 오류가 있어도 JavaScript는 만들어질 수 있습니다(설정으로 막을 수 있음). 타입 검사는 "실행 가능한가"가 아니라 "약속이 지켜졌는가"를 봅니다.

:::tip[Python/R 사용자를 위해]
Python 타입 힌트와 비교하면 TypeScript의 위치가 분명해집니다.

| | Python 타입 힌트 | TypeScript |
|---|---|---|
| 문법 | `def add(a: int, b: int) -> int:` | `function add(a: number, b: number): number` |
| 검사 시점 | 별도 도구(mypy, pyright)를 **직접 돌려야** 검사 | 컴파일·에디터에서 **항상** 검사 |
| 어겼을 때 | 그냥 실행됨 (힌트는 주석에 가까움) | 컴파일 오류 — 코드가 배포 파이프라인을 통과하지 못함 |
| 생태계 | 힌트 없는 코드가 아직 많음 | 주요 라이브러리 대부분이 타입 제공 |

R에는 타입 선언이 아예 없으니(`is.numeric()`으로 실행 중 확인만 가능), "실행하기 전에 오류를 잡는다"는 경험 자체가 TypeScript에서 새롭게 얻는 것입니다.
:::

## 왜 지금 TypeScript인가

**업계 표준이 되었습니다.** 새로 시작하는 웹 프로젝트 대부분이 TypeScript를 선택하고 있으며, React, Vue, Angular 등 주요 프레임워크의 공식 문서가 TypeScript를 기본으로 안내합니다. VS Code, Slack 데스크톱 앱 같은 대형 소프트웨어도 TypeScript로 작성되었습니다.

**AI 시대의 언어이기도 합니다.** 몇 가지 이유가 있습니다.

- **AI 도구의 생태계가 TypeScript 중심입니다.** Anthropic, OpenAI 등의 공식 SDK가 TypeScript를 1순위로 지원하고, AI 응용을 만드는 프레임워크(Vercel AI SDK, LangChain.js 등)와 MCP(Model Context Protocol) 서버 생태계에서도 TypeScript가 주력 언어입니다.
- **타입이 곧 문서이자 검증기입니다.** AI가 코드를 생성하는 시대에는 "생성된 코드가 맞는지"를 기계적으로 검증하는 수단이 중요해집니다. 타입 시스템은 AI가 만든 코드의 오류를 즉시 드러내는 1차 안전망 역할을 합니다.
- **프론트엔드부터 서버까지 하나의 언어로.** 웹 UI(React), 서버(Node.js), 스크립트까지 한 언어로 해결할 수 있어, 데이터 분석(Python/R)과 결과물 전달(웹)을 잇는 다리가 됩니다.

## 타입 추론 — 생각보다 적게 쓴다

"모든 변수에 타입을 붙여야 하나?"라고 걱정할 수 있는데, 그렇지 않습니다. TypeScript는 **타입 추론(type inference)**&#8203;이 강력해서, 컴파일러가 스스로 알아낼 수 있는 타입은 쓰지 않아도 됩니다.

```ts
let count = 10;        // number로 추론 — 표기 불필요
let name = "Ada";      // string으로 추론

count = "ten";
// 오류: Type 'string' is not assignable to type 'number'.
```

타입을 하나도 안 썼는데도 오류를 잡아 줍니다. 실무 TypeScript 코드는 "타입 표기 반, 추론 반"입니다. 어디에 쓰고 어디서 생략하는지는 4장에서 다시 다룹니다.

## 정리

- TypeScript는 JavaScript의 상위 집합으로, **정적 타입 검사**를 추가한 언어입니다.
- 컴파일러(`tsc`)가 타입을 검사한 뒤 타입을 지운 JavaScript를 생성하며, 실행은 그 JavaScript가 합니다.
- Python 타입 힌트와 문법은 닮았지만, TypeScript의 타입은 **항상, 강제로** 검사됩니다.
- 타입 추론 덕분에 모든 곳에 타입을 쓸 필요는 없습니다.

## 더 읽어보기

- [TypeScript for the New Programmer](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html) — 공식 문서의 입문자용 개요. JavaScript와의 관계를 설명합니다.
- [TypeScript for JavaScript Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html) — JS를 아는 사람을 위한 5분 요약. 지금 여러분에게 가장 알맞은 출발점입니다.
- [The Basics — Static type-checking](https://www.typescriptlang.org/docs/handbook/2/basic-types.html#static-type-checking) — 정적 타입 검사가 잡아 주는 오류의 종류를 예제로 보여 주는 핸드북 섹션.
- [The Basics — Erased Types](https://www.typescriptlang.org/docs/handbook/2/basic-types.html#erased-types) — 컴파일 시 타입이 지워진다는 것이 무슨 뜻인지 설명하는 섹션.
