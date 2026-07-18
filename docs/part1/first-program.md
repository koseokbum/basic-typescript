---
title: 3. 첫 프로그램
---

# 첫 프로그램

2장에서 만든 `ts-practice` 프로젝트에서 첫 TypeScript 프로그램을 작성하고, **작성 → 컴파일 → 실행**의 전체 흐름을 경험합니다. 그리고 일부러 타입 오류를 만들어 컴파일러가 어떻게 도와주는지 확인합니다.

## 작성하고 실행하기

`hello.ts` 파일을 만듭니다.

```ts title="hello.ts"
function greet(name: string): string {
  return `안녕하세요, ${name}님!`;
}

const message = greet("Ada");
console.log(message);
```

낯선 부분을 짚어 보면:

- `name: string` — 매개변수 타입. "이 함수는 문자열을 받는다."
- `): string` — 반환 타입. "이 함수는 문자열을 돌려준다." (사실 생략해도 추론됩니다)
- `` `안녕하세요, ${name}님!` `` — 백틱(`` ` ``)으로 감싼 **템플릿 리터럴**. Python의 f-string(`f"안녕하세요, {name}님!"`), R의 `glue()`에 해당합니다.
- `const` — 재할당할 수 없는 변수 선언. 기본적으로 `const`를 쓰고, 재할당이 필요할 때만 `let`을 씁니다.

컴파일하고 실행합니다.

```bash
npx tsc            # 프로젝트의 .ts 파일을 컴파일 → hello.js 생성
node hello.js
# 안녕하세요, Ada님!
```

컴파일 후 폴더를 보면 `hello.js`가 생겨 있습니다. 열어 보세요.

```js title="hello.js (컴파일 결과)"
function greet(name) {
    return `안녕하세요, ${name}님!`;
}
const message = greet("Ada");
console.log(message);
```

타입 표기가 모두 사라졌습니다. 1장에서 말한 **타입 소거**를 직접 확인한 것입니다.

## 일부러 오류 만들기

이제 TypeScript가 일하는 모습을 봅시다. 잘못된 타입의 값을 넘겨 봅니다.

```ts title="hello.ts (오류 버전)"
const message = greet(42);
```

VS Code에서는 입력하는 즉시 `42` 아래에 빨간 밑줄이 생깁니다. 컴파일해 보면:

```text
hello.ts:5:23 - error TS2345: Argument of type 'number' is not
assignable to parameter of type 'string'.
```

오류 메시지 읽는 법을 익혀 두면 평생 씁니다.

- `hello.ts:5:23` — 파일, 행, 열. 클릭하면 해당 위치로 이동합니다.
- `TS2345` — 오류 코드. 검색하면 해설을 찾을 수 있습니다.
- 본문 — "`number` 타입의 인수는 `string` 타입의 매개변수에 할당할 수 없다." TypeScript 오류의 대부분은 이런 "X는 Y에 할당할 수 없다(not assignable)" 형태입니다.

:::tip[Python/R 사용자를 위해]
Python이었다면 `greet(42)`는 **일단 실행되고**, 심지어 `f"...{42}..."`가 동작하니 조용히 이상한 결과를 냈을 것입니다. R도 `paste()`가 숫자를 자동 변환하므로 마찬가지입니다. 동적 언어에서는 이런 버그가 실행 결과를 보고서야(혹은 사용자가 신고해야) 발견되지만, TypeScript는 **코드를 저장하는 순간** 알려 줍니다. 프로그램이 커질수록 이 차이는 기하급수적으로 중요해집니다.
:::

## 오탈자도 잡아 준다

타입 검사의 보너스: 존재하지 않는 속성이나 함수 이름을 쓰면 바로 잡아 줍니다.

```ts
const user = { name: "Ada", age: 36 };

console.log(user.nmae);
// 오류: Property 'nmae' does not exist on type '{ name: string; age: number; }'.
```

`user`에는 `nmae`라는 속성이 없다고 즉시 알려 줍니다(에디터에 따라 "Did you mean 'name'?"처럼 올바른 이름을 제안해 주기도 합니다). JavaScript였다면 오류 없이 `undefined`가 출력되고 조용히 넘어갔을 상황입니다.

## 추론을 눈으로 확인하기

반환 타입을 지워도 TypeScript는 스스로 알아냅니다.

```ts
function add(a: number, b: number) {
  return a + b;
}
// 마우스를 올리면: function add(a: number, b: number): number
```

VS Code나 Playground에서 `add`에 마우스를 올려 보세요. 반환 타입이 `number`로 추론되어 있습니다. **매개변수 타입은 써 주고, 반환 타입은 추론에 맡기는 것**이 흔한 스타일입니다(명시하는 팀도 있습니다 — 6장에서 다시 이야기합니다).

## 연습 문제

[Playground](https://www.typescriptlang.org/play)에서 직접 풀어 보세요.

1. `introduce(name: string, age: number)` 함수를 만들어 `"Ada(36세)"` 형태의 문자열을 반환하게 하세요. 템플릿 리터럴을 사용하세요.
2. 완성한 함수에 `introduce("Ada", "36")`처럼 잘못된 타입을 넘겨 보고, 오류 메시지를 소리 내어 해석해 보세요.
3. Playground 오른쪽의 컴파일된 JS에서 타입 표기가 어떻게 사라졌는지 확인하세요.

## 정리

- **작성(.ts) → 컴파일(tsc) → 실행(node .js)** 흐름을 경험했습니다.
- 컴파일 결과물에서 타입이 지워진 것을 직접 확인했습니다.
- 오류 메시지는 "X는 Y에 할당할 수 없다" 패턴이 대부분이며, 위치·코드·제안까지 담고 있습니다.
- 타입 검사는 타입 불일치뿐 아니라 오탈자까지 잡아 줍니다.

## 더 읽어보기

- [The Basics — Non-exception Failures](https://www.typescriptlang.org/docs/handbook/2/basic-types.html#non-exception-failures) — JS라면 조용히 넘어갔을 버그(오탈자, 미호출 함수 등)를 TS가 잡는 예제들.
- [The Basics — Explicit Types](https://www.typescriptlang.org/docs/handbook/2/basic-types.html#explicit-types) — 타입 표기를 언제 쓰고 언제 추론에 맡기는지.
- [The Basics — Emitting with Errors](https://www.typescriptlang.org/docs/handbook/2/basic-types.html#emitting-with-errors) — 오류가 있어도 JS가 생성되는 이유와 `noEmitOnError` 옵션.
