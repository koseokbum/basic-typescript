---
title: 6. 함수 타입
---

# 함수 타입

함수는 타입 검사의 최전선입니다. "무엇을 받고 무엇을 돌려주는가"를 타입으로 못 박아 두면, 함수를 잘못 쓰는 실수 대부분이 컴파일 단계에서 걸러집니다.

## 매개변수와 반환 타입

```ts
function bmi(weightKg: number, heightM: number): number {
  return weightKg / (heightM * heightM);
}

bmi(70, 1.75);        // OK
bmi(70);              // 오류: Expected 2 arguments, but got 1.
bmi("70kg", 1.75);    // 오류: Argument of type 'string' is not assignable...
```

Python과 달리 **인수 개수도 엄격하게** 검사합니다. 적게 줘도, 많이 줘도 오류입니다.

**반환 타입은 생략하면 추론됩니다.** 그럼 언제 명시할까요?

- **추론에 맡기기** — 짧은 함수, 내부 구현용 함수.
- **명시하기** — 외부에 공개하는 함수, 또는 "반환 타입이 계약"인 함수. 명시해 두면 구현 실수가 함수 내부에서 바로 잡히고, 문서 역할도 합니다.

## 선택적 매개변수와 기본값

```ts
// ? — 생략 가능 (값은 undefined가 될 수 있음)
function greet(name: string, title?: string): string {
  return title ? `${title} ${name}` : name;
}
greet("Ada");              // "Ada"
greet("Ada", "Dr.");       // "Dr. Ada"

// 기본값 — 생략하면 기본값 사용 (Python의 def f(x=10)과 동일)
function repeat(text: string, times: number = 2): string {
  return text.repeat(times);
}
repeat("ha");              // "haha"
```

기본값이 있으면 타입도 자동 추론되므로 `times: number = 2`에서 `: number`는 생략해도 됩니다. 참고로 Python의 키워드 인수(`f(times=3)`)는 JavaScript에 없습니다 — 대신 객체를 매개변수로 받는 패턴을 씁니다.

```ts
function makeChart(options: { title: string; width?: number; color?: string }) {
  // ...
}
makeChart({ title: "매출", color: "steelblue" });   // 키워드 인수 같은 효과
```

R의 `plot(x, main = "제목", col = "blue")` 같은 호출에 익숙하다면, TypeScript에서는 이 "옵션 객체 패턴"이 그 역할을 한다고 기억하세요.

## 화살표 함수

함수를 만드는 또 다른 문법으로, 특히 **다른 함수에 넘기는 짧은 함수**에 많이 씁니다. Python의 `lambda`, R의 `\(x) x * 2`에 해당합니다.

```ts
const double = (x: number): number => x * 2;

// 콜백으로 쓸 때 진가 발휘
const nums = [1, 2, 3, 4];
const doubled = nums.map((x) => x * 2);      // [2, 4, 6, 8]
const evens = nums.filter((x) => x % 2 === 0);  // [2, 4]
```

주목할 점: `map` 안의 `(x) => x * 2`에는 타입 표기가 없는데도 `x`는 `number`로 추론됩니다. `nums`가 `number[]`이므로 문맥상 `x`가 `number`일 수밖에 없기 때문입니다. 이를 **문맥적 타이핑(contextual typing)**&#8203;이라 합니다. 콜백에는 대개 타입을 쓰지 않아도 됩니다.

:::tip[Python/R 사용자를 위해]
`nums.map(f)`, `nums.filter(f)`는 Python의 `map(f, nums)`/리스트 컴프리헨션, R의 `purrr::map_dbl(nums, f)`/`sapply`에 해당합니다. JavaScript에서는 반복문보다 이런 배열 메서드 체인이 관용적이며, R의 파이프(`|>`)로 함수를 이어 가는 감각과 비슷합니다.

```ts
const result = nums.filter((x) => x % 2 === 0).map((x) => x * 10);  // [20, 40]
```
:::

## 함수 타입 표현식 — 함수를 값으로 다루기

함수를 매개변수로 받거나 변수에 담을 때, "이런 함수여야 한다"는 타입을 쓸 수 있습니다.

```ts
// (매개변수: 타입) => 반환타입
type Formatter = (value: number) => string;

function printAll(nums: number[], fmt: Formatter) {
  for (const n of nums) {
    console.log(fmt(n));
  }
}

printAll([1.234, 5.678], (n) => n.toFixed(1));   // "1.2" "5.7"
```

`(value: number) => string`이 **함수 타입 표현식**입니다. 화살표 함수 문법과 닮아서 기억하기 쉽습니다. "함수를 받는 함수"는 R에서 `sapply(x, f)`처럼 늘 쓰던 패턴이니 개념은 익숙할 것입니다 — 이제 그 `f`의 형태까지 컴파일러가 검사해 줄 뿐입니다.

## void — 돌려주는 것이 없는 함수

값을 반환하지 않는 함수의 반환 타입은 `void`입니다.

```ts
function logMessage(message: string): void {
  console.log(message);
}

const result = logMessage("hi");
// result의 타입은 void — 값을 쓰려고 하면 오류
```

Python 함수가 `return` 없이 끝나면 `None`을 돌려주듯, JavaScript 함수는 `undefined`를 돌려줍니다. `void`는 "반환값을 사용하지 말라"는 타입 차원의 선언입니다.

## 연습 문제

1. `(s: string) => number` 타입의 함수를 만들어 문자열의 길이를 반환하게 하세요. 그리고 `["a", "bb", "ccc"].map(...)`에 넘겨 `[1, 2, 3]`을 얻어 보세요.
2. `applyTwice(value: number, fn: (n: number) => number)` 함수를 작성하세요 — `fn`을 두 번 적용해 반환합니다. `applyTwice(3, (n) => n * 10)`은 `300`이어야 합니다.
3. 옵션 객체 패턴으로 `formatName({ first, last, upper? })` 함수를 만들어 보세요. `upper`가 `true`면 대문자로 반환합니다.

## 정리

- 매개변수 타입은 필수(추론 불가), 반환 타입은 추론 가능 — 공개 함수라면 명시가 좋은 습관입니다.
- 인수 개수까지 엄격히 검사됩니다. 선택적 매개변수는 `?`, 기본값은 `=`.
- 키워드 인수 대신 **옵션 객체 패턴**을 씁니다.
- 콜백의 매개변수는 문맥적 타이핑으로 자동 추론됩니다.
- 함수 자체의 타입은 `(x: number) => string` 형태로 씁니다.
- 반환값 없는 함수는 `void`.

## 더 읽어보기

- [Everyday Types — Functions](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions) — 매개변수·반환 타입 표기 기초.
- [More on Functions — Function Type Expressions](https://www.typescriptlang.org/docs/handbook/2/functions.html#function-type-expressions) — 함수 타입 표현식.
- [More on Functions — Optional Parameters](https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters) — 선택적 매개변수 상세.
- [More on Functions — void](https://www.typescriptlang.org/docs/handbook/2/functions.html#void) — `void`의 정확한 의미.
- [MDN — Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) — 화살표 함수의 JavaScript 문법 정리.
