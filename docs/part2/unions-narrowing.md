---
title: 7. 유니언 타입과 내로잉
---

# 유니언 타입과 내로잉

이 장은 TypeScript다움의 핵심입니다. "A일 수도 있고 B일 수도 있다"를 타입으로 표현하는 **유니언(union)**, 그리고 "지금 이 지점에서는 A다"를 컴파일러에게 증명하는 **내로잉(narrowing)**&#8203;을 배웁니다.

## 유니언 타입 — 이것 또는 저것

`|`로 타입을 이어 붙이면 "둘 중 하나"라는 타입이 됩니다.

```ts
let id: number | string;

id = 123;      // OK
id = "abc";    // OK
id = true;     // 오류: Type 'boolean' is not assignable to type 'string | number'.
```

유니언 타입 값에는 **모든 구성원이 공통으로 가진 기능만** 쓸 수 있습니다.

```ts
function printId(id: number | string) {
  console.log(id.toUpperCase());
  // 오류: Property 'toUpperCase' does not exist on type 'string | number'.
  //       (number에는 toUpperCase가 없으므로)
}
```

합리적인 제약입니다 — `id`가 숫자였다면 실행 중에 터졌을 코드니까요. 그럼 어떻게 문자열 전용 기능을 쓸까요? **확인하면 됩니다.**

## 내로잉 — 확인하면 좁혀진다

```ts
function printId(id: number | string) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());   // 이 블록에서 id는 string
  } else {
    console.log(id.toFixed(2));      // 이 블록에서 id는 number
  }
}
```

`typeof id === "string"` 검사를 통과한 블록 안에서 TypeScript는 `id`를 `string`으로 **좁혀서** 취급합니다. 특별한 문법이 아니라 **평범한 JavaScript 조건문을 컴파일러가 이해하는 것**입니다. 이것이 내로잉입니다.

:::tip[Python/R 사용자를 위해]
Python으로 치면 `isinstance(x, str)` 검사 후 안심하고 문자열 메서드를 쓰는 것과 같은데, 차이는 TypeScript가 그 검사를 **정적으로 추적**한다는 점입니다. 검사를 빼먹으면 오류가 나므로, "확인 안 하고 쓰는" 실수가 원천 차단됩니다. R에서 `if (is.character(x))`로 분기하던 방어적 코드가, 여기서는 컴파일러가 강제하는 규칙이 된 셈입니다.
:::

대표적인 내로잉 수단들:

```ts
// typeof — 원시 타입 구분
if (typeof value === "number") { /* number */ }

// === — null/undefined 걸러내기
function greet(name: string | null) {
  if (name !== null) {
    console.log(name.toUpperCase());   // string
  }
}

// in — 속성 존재로 객체 구분
interface Dog { bark: () => void }
interface Cat { meow: () => void }
function speak(animal: Dog | Cat) {
  if ("bark" in animal) {
    animal.bark();     // Dog
  } else {
    animal.meow();     // Cat
  }
}

// Array.isArray — 배열 구분
function describe(x: string | string[]): string {
  return Array.isArray(x) ? `문자열 ${x.length}개` : x;
}
```

## 리터럴 타입 — 값 자체가 타입

TypeScript에서는 특정 **값 하나**도 타입이 될 수 있습니다.

```ts
let direction: "left" | "right";

direction = "left";     // OK
direction = "up";       // 오류: Type '"up"' is not assignable to type '"left" | "right"'.
```

`"left"`라는 리터럴 타입은 "정확히 이 문자열만 허용"을 뜻합니다. 리터럴 유니언은 **열거형 대용**으로 아주 널리 쓰입니다.

```ts
type SortOrder = "asc" | "desc";

function sortBy(column: string, order: SortOrder) { /* ... */ }

sortBy("age", "asc");     // OK
sortBy("age", "ascending");
// 오류 — 오타·잘못된 옵션이 컴파일에서 잡힘. 에디터 자동완성도 됩니다.
```

R에서 `match.arg(order, c("asc", "desc"))`로 실행 중에 검사하던 것이 컴파일 타임으로 앞당겨진 것입니다.

## 판별 유니언 — 태그로 구분되는 형태들

실전에서 가장 강력한 패턴입니다. 여러 형태의 객체가 **공통 리터럴 속성(태그)**&#8203;으로 구분될 때, 태그를 검사하면 전체 객체 타입이 좁혀집니다.

```ts
interface Circle {
  kind: "circle";      // 리터럴 타입 속성 = 태그
  radius: number;
}
interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}
type Shape = Circle | Rectangle;

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;      // shape는 Circle
    case "rectangle":
      return shape.width * shape.height;       // shape는 Rectangle
  }
}
```

`shape.kind`만 확인했는데 `radius`, `width` 같은 **다른 속성까지 안전하게** 쓸 수 있게 되었습니다. API 응답(`{ status: "ok", data }` vs `{ status: "error", message }`), React의 상태 관리 등 도처에서 쓰는 패턴이니 꼭 손에 익혀 두세요.

## 빠뜨림까지 잡는 never

판별 유니언 + `switch`의 보너스: 나중에 `Triangle`을 `Shape`에 추가하고 `switch`를 안 고치면 어떻게 될까요? `never` 타입을 이용하면 컴파일러가 알려 줍니다.

```ts
function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    default: {
      const _exhaustive: never = shape;   // 모든 경우를 처리했다면 여기 도달 불가
      return _exhaustive;
    }
  }
}
```

모든 경우를 처리했다면 `default`에서 `shape`는 `never`(불가능)가 되어 통과합니다. `Triangle`을 추가하면 `default`의 `shape`가 `Triangle`이 되어 **오류가 발생** — "처리 안 한 경우가 있다"고 컴파일러가 짚어 주는 것입니다.

## strictNullChecks — 십억 달러의 실수 방지

4장에서 본 대로, `strict` 모드에서 `null`/`undefined`는 유니언으로 명시해야 하고, 쓰기 전에 내로잉해야 합니다.

```ts
function findUser(id: number): string | null {
  return id === 1 ? "Ada" : null;
}

const name = findUser(2);
console.log(name.toUpperCase());
// 오류: 'name' is possibly 'null'.

if (name !== null) {
  console.log(name.toUpperCase());   // OK
}
```

"null일 수도 있는 값을 확인 없이 쓰는" 버그 — null 참조 오류는 그 발명자가 "십억 달러의 실수"라고 부른 소프트웨어 역사상 가장 흔한 버그입니다. TypeScript에서는 이 확인을 컴파일러가 강제합니다.

## 연습 문제

1. `toNumber(x: string | number): number` 함수를 작성하세요. 문자열이면 `Number(x)`로 변환하고, 숫자면 그대로 반환합니다. `typeof`로 내로잉하세요.
2. `type Level = "debug" | "info" | "error"`를 만들고, `log(message: string, level: Level)` 함수에서 `level`에 따라 접두어를 붙여 출력해 보세요.
3. `{ status: "ok"; data: string }`과 `{ status: "error"; message: string }`의 유니언 `ApiResult`를 만들고, 판별 유니언 패턴으로 처리하는 함수를 작성해 보세요.

## 정리

- `A | B`는 "A 또는 B". 공통 기능만 바로 쓸 수 있고, 나머지는 **내로잉 후** 사용합니다.
- 내로잉은 `typeof`, `===`, `in`, `Array.isArray` 같은 평범한 JS 검사를 컴파일러가 추적하는 것입니다.
- 리터럴 타입 유니언(`"asc" | "desc"`)은 안전한 옵션 값 표현의 표준 도구입니다.
- **판별 유니언**(태그 속성 + switch)은 여러 형태의 데이터를 다루는 핵심 패턴입니다.
- `never`를 이용한 완전성 검사로 "처리 안 한 경우"까지 잡을 수 있습니다.

## 더 읽어보기

- [Everyday Types — Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types) — 유니언 기초와 "공통 기능만 허용" 규칙.
- [Everyday Types — Literal Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types) — 리터럴 타입.
- [Narrowing — typeof type guards](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-type-guards) — typeof 내로잉.
- [Narrowing — The in operator narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-in-operator-narrowing) — in 연산자 내로잉.
- [Narrowing — Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions) — 판별 유니언 공식 해설 (이 장의 Shape 예제의 원전).
- [Narrowing — The never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type) — never와 완전성 검사.
