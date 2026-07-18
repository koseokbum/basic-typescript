---
title: 11. 모듈과 npm 생태계
---

# 모듈과 npm 생태계

프로그램이 조금만 커져도 파일을 나누게 됩니다. 이 장에서는 파일 간에 코드를 주고받는 **모듈 시스템**, 그리고 npm 패키지의 타입이 어떻게 제공되는지를 다룹니다.

## export와 import

내보내고 싶은 것에 `export`를 붙이고, 쓰는 쪽에서 `import`합니다.

```ts title="mathUtils.ts"
export function mean(nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export const PI = 3.14159;

export interface Stats {
  mean: number;
  n: number;
}
```

```ts title="app.ts"
import { mean, PI, type Stats } from "./mathUtils.js";

const s: Stats = { mean: mean([1, 2, 3]), n: 3 };
console.log(s, PI);
```

- `./mathUtils.js` — **상대 경로**로 시작하면 내 프로젝트의 파일입니다. 확장자는 설정에 따라 `.js`(현대 표준, 컴파일 후 파일명 기준) 또는 생략을 씁니다. 낯설지만 `.ts` 파일을 가리키는데 `.js`로 쓰는 것이 현재 표준 방식입니다.
- `type Stats` — 타입만 가져올 때 `type` 키워드를 붙이면, 컴파일 시 지워질 것임이 명확해집니다(안 붙여도 대개 동작하지만 붙이는 것이 좋은 습관입니다).

:::tip[Python/R 사용자를 위해]
| Python | TypeScript |
|---|---|
| `from math_utils import mean` | `import { mean } from "./mathUtils.js"` |
| `import pandas as pd` | `import * as d3 from "d3"` |
| 파일이 곧 모듈 | 파일이 곧 모듈 (같음!) |
| 어디서나 임포트 가능 | 어디서나 임포트 가능 (같음) |

결정적 차이 하나 — Python은 `import`만 하면 모듈의 모든 공개 이름을 쓸 수 있지만, JavaScript/TypeScript는 **`export`한 것만** 내보내집니다. 내보내지 않은 것은 파일 밖에서 완전히 보이지 않습니다. R로 치면 패키지의 `NAMESPACE`에서 `export()`한 함수만 쓸 수 있는 것과 같은 구조입니다.
:::

## default export

파일의 "대표 하나"를 내보내는 문법도 있습니다.

```ts title="logger.ts"
export default function log(message: string) {
  console.log(`[LOG] ${message}`);
}
```

```ts title="app.ts"
import log from "./logger.js";   // 중괄호 없음, 이름도 자유
```

named export(중괄호)와 default export의 차이는 문법 취향에 가깝습니다. **이름 기반(named)이 오타에 안전하고 자동 완성이 잘 되므로, 직접 만드는 코드는 named를 기본으로** 하는 것을 권합니다. 다만 React 컴포넌트는 default export 관행이 흔해서 둘 다 읽을 줄 알아야 합니다.

## npm 패키지 설치와 임포트

외부 패키지는 npm으로 설치하고, 경로 없이 이름으로 임포트합니다.

```bash
npm install date-fns
```

```ts
import { format } from "date-fns";

console.log(format(new Date(), "yyyy-MM-dd"));
```

`"date-fns"`처럼 상대 경로가 아닌 것은 `node_modules` 폴더에서 찾습니다. Python의 site-packages, R의 라이브러리 폴더에 해당하며, **프로젝트마다 따로** 설치된다는 점에서 Python 가상환경이 기본 내장된 것과 같습니다.

## 패키지의 타입은 어디서 오는가

TypeScript의 큰 즐거움: 잘 만든 패키지는 **타입까지 함께** 옵니다. `date-fns`를 설치하면 `format`의 매개변수 타입, 반환 타입, 문서가 에디터에 바로 뜹니다. 타입 제공 방식은 두 가지입니다.

**1) 패키지에 내장** — 요즘 패키지 대부분은 컴파일된 JS와 함께 **타입 선언 파일**(`.d.ts`)을 배포합니다. `.d.ts`는 "구현은 없고 타입 서명만 있는" 파일로, Python의 `.pyi` 스텁 파일과 정확히 같은 역할입니다.

**2) DefinitelyTyped(@types)** — 오래된 JS 패키지가 타입을 제공하지 않으면, 커뮤니티가 관리하는 타입 저장소에서 별도로 설치합니다.

```bash
npm install lodash
npm install --save-dev @types/lodash   # 타입만 따로 설치
```

타입이 없는 패키지를 임포트하면 이런 오류가 나는데,

```text
Could not find a declaration file for module 'some-package'. ...
Try `npm i --save-dev @types/some-package` if it exists ...
```

메시지가 시키는 대로 `@types/...`를 설치하면 해결되는 경우가 대부분입니다.

## package.json 잠깐 보기

프로젝트 루트의 `package.json`은 의존성 목록과 스크립트를 담습니다.

```json title="package.json (발췌)"
{
  "name": "ts-practice",
  "type": "module",
  "scripts": {
    "check": "tsc --noEmit",
    "start": "tsx app.ts"
  },
  "dependencies": { "date-fns": "^4.1.0" },
  "devDependencies": { "typescript": "^5.9.3", "tsx": "^4.20.0" }
}
```

- `dependencies` — 프로그램 실행에 필요한 패키지.
- `devDependencies` — 개발할 때만 필요한 도구(typescript, tsx, `@types/...` 등).
- `scripts` — `npm run check`처럼 실행하는 명령 모음. R의 Makefile, Python의 `[tool.poetry.scripts]`쯤에 해당합니다.
- `"type": "module"` — 이 프로젝트가 현대 표준인 **ES 모듈**(`import`/`export`) 방식임을 선언합니다. 예전 방식(CommonJS, `require()`)의 코드를 문서·예제에서 만날 수 있는데, "옛 문법이구나"라고 알아만 두면 됩니다.

## 연습 문제

1. `stringUtils.ts` 파일에 `capitalize(s: string): string`을 `export`로 작성하고, 다른 파일에서 임포트해 사용해 보세요.
2. `export`를 지우면 임포트하는 쪽에 어떤 오류가 나는지 확인하세요.
3. `npm install date-fns` 후 `format(new Date(), ...)`를 호출해 보고, `format`에 마우스를 올려 타입 정보가 뜨는 것을 확인하세요.

## 정리

- `export`한 것만 다른 파일에서 `import`할 수 있습니다. 상대 경로는 내 파일, 이름만 쓰면 npm 패키지입니다.
- named export를 기본으로, default export도 읽을 줄 알아야 합니다.
- 패키지 타입은 내장 `.d.ts` 또는 `@types/패키지명`으로 제공됩니다.
- `package.json`의 `dependencies`/`devDependencies`/`scripts` 구조를 파악해 두세요.

## 더 읽어보기

- [Modules — ES Module Syntax](https://www.typescriptlang.org/docs/handbook/2/modules.html#es-module-syntax) — export/import 문법 공식 정리.
- [Modules — import type](https://www.typescriptlang.org/docs/handbook/2/modules.html#typescript-specific-es-module-syntax) — 타입 전용 임포트.
- [Type Declarations — DefinitelyTyped / @types](https://www.typescriptlang.org/docs/handbook/2/type-declarations.html#definitelytyped--types) — @types 패키지의 원리.
- [MDN — JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — ES 모듈 자체에 대한 자세한 안내.
