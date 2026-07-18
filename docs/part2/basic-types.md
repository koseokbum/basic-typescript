---
title: 4. 기본 타입
---

# 기본 타입

이 장에서는 TypeScript의 원시 타입, 배열, 그리고 특별한 타입인 `any`와 `unknown`을 다룹니다. 어디에 타입을 쓰고 어디서 추론에 맡기는지도 정리합니다.

## 원시 타입 — string, number, boolean

JavaScript의 세 가지 대표 원시 값에는 같은 이름의 타입이 있습니다.

```ts
let title: string = "TypeScript";
let year: number = 2012;
let done: boolean = false;
```

주의할 점: 타입 이름은 **모두 소문자**입니다. `String`, `Number`(대문자)는 다른 의미의 특수한 타입이므로 쓰지 않습니다.

:::tip[Python/R 사용자를 위해]
- JavaScript/TypeScript의 `number`는 정수·실수 구분이 없습니다. Python의 `int`/`float`, R의 `integer`/`double` 구분이 하나로 합쳐진 것입니다 (내부적으로는 모두 64비트 부동소수점).
- R 사용자 주의: R에는 스칼라가 없고 모든 것이 벡터지만(`length(3)`은 1), TypeScript의 `number`는 진짜 단일 값입니다. 벡터 같은 것이 필요하면 배열을 씁니다.
- `boolean` 값은 `true`/`false` — Python의 `True`/`False`, R의 `TRUE`/`FALSE`와 달리 소문자입니다.
:::

## 타입 추론과 명시적 표기

3장에서 본 대로, 초깃값이 있으면 타입 표기는 대부분 불필요합니다.

```ts
let title = "TypeScript";   // string으로 추론
let year = 2012;            // number로 추론
```

그래서 위의 `let title: string = "TypeScript"`는 사실 **군더더기**입니다. 명시적 표기가 꼭 필요한 대표 상황은 두 가지입니다.

**1) 선언과 할당이 떨어져 있을 때**

```ts
let result: string;   // 아직 값이 없음 — 추론할 재료가 없다
if (Math.random() > 0.5) {
  result = "앞면";
} else {
  result = "뒷면";
}
```

**2) 함수의 매개변수** — 함수 정의만 보고는 무엇이 들어올지 알 수 없으므로 표기가 필요합니다(6장).

## 배열

배열 타입은 `요소타입[]`으로 씁니다.

```ts
const scores: number[] = [85, 92, 78];
const names: string[] = ["Ada", "Grace"];

scores.push(90);      // OK
scores.push("A+");
// 오류: Argument of type 'string' is not assignable to parameter of type 'number'.
```

물론 초깃값이 있으면 추론됩니다 — `const scores = [85, 92, 78]`은 자동으로 `number[]`입니다. `Array<number>`라는 표기법도 있는데 의미는 같습니다(제네릭 문법 — 9장에서 배웁니다).

:::tip[Python/R 사용자를 위해]
Python 리스트는 `[1, "a", True]`처럼 아무거나 섞을 수 있지만, TypeScript 배열은 기본적으로 **한 가지 타입만** 담습니다. R의 원자 벡터(`c(1, 2, 3)`)가 한 타입만 담는 것과 같은 감각입니다. 섞고 싶다면 유니언 타입(`(number | string)[]`, 7장)으로 "섞겠다"고 명시해야 합니다.
:::

## 객체 맛보기

객체(Python의 dict + dataclass를 합친 듯한 존재)의 타입도 추론됩니다.

```ts
const user = { name: "Ada", age: 36 };
// 추론된 타입: { name: string; age: number; }

user.age = 37;        // OK
user.age = "많음";
// 오류: Type 'string' is not assignable to type 'number'.
```

객체 타입을 직접 정의하는 방법(인터페이스)은 5장에서 본격적으로 다룹니다.

## any — 타입 검사 끄기

`any`는 "이 값에 대해서는 검사하지 말라"는 타입입니다. 무엇이든 할 수 있고, 무엇이든 통과합니다.

```ts
let data: any = "hello";
data = 42;            // 통과
data.foo.bar.baz;     // 통과 — 실행하면 터진다!
data();               // 이것도 통과
```

`any`는 TypeScript의 안전망에 뚫린 구멍입니다. JavaScript 코드를 점진적으로 옮길 때를 위한 탈출구일 뿐, **새로 작성하는 코드에서는 쓰지 않는 것이 원칙**입니다.

:::caution[암묵적 any를 조심하세요]
타입을 표기하지 않았고 추론할 재료도 없으면 조용히 `any`가 됩니다(예: 타입 없는 매개변수). `tsconfig.json`의 `strict` 모드에 포함된 `noImplicitAny`가 이런 경우를 오류로 잡아 줍니다. 2장에서 `strict: true`를 켜 둔 이유 중 하나입니다.
:::

## unknown — 안전한 any

`unknown`은 "무엇인지 아직 모르는 값"입니다. `any`처럼 아무 값이나 담을 수 있지만, 결정적 차이는 **확인하기 전까지 아무것도 못 하게 막는다**는 점입니다.

```ts
let value: unknown = JSON.parse('{"name": "Ada"}');

value.name;
// 오류: 'value' is of type 'unknown'.

if (typeof value === "string") {
  value.toUpperCase();   // OK — 문자열임을 확인한 블록 안에서는 허용
}
```

외부에서 오는 값(API 응답, 사용자 입력, `JSON.parse` 결과)처럼 타입을 장담할 수 없는 값에는 `any` 대신 `unknown`을 쓰세요. "확인한 뒤에 쓴다"를 컴파일러가 강제해 줍니다. 이 "확인해서 좁히기"가 7장의 주제인 **내로잉**입니다.

## null과 undefined

JavaScript에는 "값이 없음"이 두 가지 있습니다 — `null`(의도적으로 비움)과 `undefined`(아직 할당 안 됨). Python의 `None`, R의 `NULL`/`NA`에 해당하는 개념입니다.

`strict` 모드에서는 이들이 다른 타입에 몰래 섞이지 못합니다.

```ts
let nickname: string = null;
// 오류: Type 'null' is not assignable to type 'string'. (strict 모드)
```

"없을 수도 있는 문자열"은 `string | null`이라는 유니언 타입으로 표현하는데, 7장에서 자세히 다룹니다.

## 정리

- 원시 타입은 소문자 `string`, `number`, `boolean`. `number`는 정수/실수 구분이 없습니다.
- 초깃값이 있으면 추론에 맡기고, **매개변수와 값 없는 선언**에만 표기하는 것이 기본 스타일입니다.
- 배열은 `number[]` 형태로, 한 타입만 담는 것이 기본입니다.
- `any`는 검사 포기(쓰지 말 것), `unknown`은 "확인 후 사용"을 강제하는 안전한 대안입니다.
- `strict` 모드에서 `null`/`undefined`는 별도 타입으로 엄격히 관리됩니다.

## 더 읽어보기

- [Everyday Types — The primitives](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#the-primitives-string-number-and-boolean) — 원시 타입 공식 설명.
- [Everyday Types — Arrays](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays) — 배열 타입 표기.
- [Everyday Types — any](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#any) — `any`와 `noImplicitAny`.
- [Everyday Types — Type Annotations on Variables](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-annotations-on-variables) — 변수 타입 표기와 추론.
- [Everyday Types — null and undefined](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#null-and-undefined) — `strictNullChecks`의 의미.
