---
title: 9. 제네릭 기초
---

# 제네릭 기초

"어떤 타입이든 받되, 받은 그 타입을 기억한다" — 이것이 제네릭(generics)입니다. 낯선 개념 같지만, 사실 여러분은 이미 써 왔습니다. `number[]`(숫자를 담는 배열)가 바로 제네릭입니다. 이 장에서는 그런 "타입을 매개변수로 받는" 코드를 직접 만들어 봅니다.

## 문제 상황 — any의 딜레마

배열의 첫 요소를 돌려주는 함수를 만든다고 합시다.

```ts
function firstElement(arr: any[]): any {
  return arr[0];
}

const n = firstElement([1, 2, 3]);
// n의 타입은 any — 숫자 배열을 넣었다는 정보가 사라졌다!
n.toUpperCase();   // 통과되지만 실행하면 터짐
```

`any`를 쓰는 순간 "무엇을 넣었는지"가 잊혀집니다. `string[]` 버전, `number[]` 버전을 따로 만들 수도 없는 노릇이고요. **들어온 타입을 그대로 흘려보내는** 방법이 필요합니다.

## 제네릭 함수 — 타입 매개변수

```ts
function firstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const n = firstElement([1, 2, 3]);        // n: number | undefined
const s = firstElement(["a", "b"]);       // s: string | undefined
```

- `<T>` — "T라는 **타입 매개변수**를 선언한다". 함수를 호출할 때 결정됩니다.
- `arr: T[]` — T의 배열을 받고,
- `: T | undefined` — 그 T를(빈 배열일 수 있으니 undefined도) 돌려준다.

호출할 때 `firstElement<number>([1, 2, 3])`처럼 명시할 수도 있지만, **대부분 인수에서 자동 추론**되므로 쓸 일이 드뭅니다. `[1, 2, 3]`을 넣으면 컴파일러가 "아, T는 number구나"라고 알아냅니다.

:::tip[Python/R 사용자를 위해]
Python 타입 힌트의 제네릭과 정확히 같은 개념입니다.

```python
# Python 3.12+
def first_element[T](arr: list[T]) -> T | None:
    return arr[0] if arr else None
```

R에는 대응 개념이 없지만, "함수가 입력 타입에 무관하게 동작하되 출력 타입은 입력을 따라간다"는 성질 자체는 R 함수 대부분이 (검사 없이) 암묵적으로 갖고 있던 것입니다. 제네릭은 그 성질을 컴파일러가 검증 가능하게 명시하는 도구입니다.
:::

## 타입 매개변수 이름

`T`는 관례일 뿐입니다(Type의 T). 의미 있는 이름도 얼마든지 가능하며, 여러 개를 받을 수도 있습니다.

```ts
function toPair<K, V>(key: K, value: V): [K, V] {
  return [key, value];
}

const p = toPair("age", 36);   // p: [string, number]
```

`[K, V]`는 **튜플 타입** — 길이와 각 위치의 타입이 고정된 배열입니다.

## 제네릭 인터페이스

인터페이스도 타입 매개변수를 받을 수 있습니다. "무엇을 담는 상자"류의 구조에 쓰입니다.

```ts
interface ApiResponse<T> {
  success: boolean;
  data: T;
}

interface User {
  name: string;
}

const res: ApiResponse<User> = {
  success: true,
  data: { name: "Ada" },
};

res.data.name;   // OK — data가 User임을 컴파일러가 안다
```

`ApiResponse<User>`, `ApiResponse<Book[]>`처럼 하나의 정의로 온갖 응답 타입을 만들 수 있습니다. 표준 라이브러리의 `Array<number>`, `Promise<string>`(13장)도 모두 이 형태입니다 — 꺾쇠가 보이면 "무언가를 담는 제네릭이구나"라고 읽으면 됩니다.

## 타입 제약 — extends

"아무 타입이나 되지만, 최소한 이런 모양은 갖춰야 한다"는 조건을 걸 수 있습니다.

```ts
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

longest("alice", "bob");         // OK — string은 length가 있음
longest([1, 2, 3], [4, 5]);      // OK — 배열도 length가 있음
longest(10, 20);
// 오류: Argument of type 'number' is not assignable to
//       parameter of type '{ length: number; }'.
```

`T extends { length: number }` — "T는 `length: number`를 가진 타입이어야 한다". 제약 덕분에 함수 본문에서 `a.length`를 안전하게 쓸 수 있습니다. Python의 `TypeVar("T", bound=Sized)`에 해당합니다.

## 어디까지 알면 될까

제네릭은 깊이 들어가면 끝이 없지만, 기초 단계의 목표는 두 가지면 충분합니다.

1. **읽기** — `Array<T>`, `Promise<T>`, `ApiResponse<T>` 같은 코드를 만났을 때 "타입을 담는 자리"임을 알아보기.
2. **쓰기** — "입력 타입이 출력 타입에 그대로 이어지는" 간단한 함수·인터페이스를 직접 만들기.

조건부 타입, 매핑 타입 같은 고급 기능은 React와 라이브러리 코드에 익숙해진 뒤에 만나도 늦지 않습니다.

## 연습 문제

1. `lastElement<T>(arr: T[]): T | undefined`를 작성하고, 숫자 배열과 문자열 배열로 호출해 반환 타입이 다르게 추론되는 것을 마우스 호버로 확인하세요.
2. `wrap<T>(value: T): { value: T }` 함수를 만들어 보세요. `wrap(42).value + 1`이 타입 오류 없이 동작해야 합니다.
3. `getProperty<T, K extends keyof T>(obj: T, key: K)` — 조금 도전적입니다. 객체와 키를 받아 그 속성값을 돌려주는 함수를 작성해 보세요. `keyof`는 "T의 키들의 유니언"을 뜻합니다. 막히면 [공식 문서의 같은 예제](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)를 참고하세요.

## 정리

- 제네릭은 **타입을 매개변수로 받는** 함수/인터페이스입니다 — `any`와 달리 타입 정보가 보존됩니다.
- 타입 인수는 대부분 인수로부터 자동 추론됩니다.
- `interface Box<T>` 형태로 "담는 구조"를 일반화합니다. `Array<T>`, `Promise<T>`가 대표 사례입니다.
- `T extends 조건`으로 타입 매개변수에 최소 요건을 겁니다.
- 기초 단계 목표: 제네릭을 **읽을 수 있고**, 간단한 것을 **만들 수 있으면** 충분합니다.

## 더 읽어보기

- [Generics — Hello World of Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html#hello-world-of-generics) — identity 함수로 시작하는 공식 입문.
- [Generics — Generic Types](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-types) — 제네릭 인터페이스와 타입.
- [Generics — Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints) — extends 제약.
- [More on Functions — Type Parameters의 좋은 습관](https://www.typescriptlang.org/docs/handbook/2/functions.html#guidelines-for-writing-good-generic-functions) — 제네릭을 남용하지 않는 지침 3가지. 짧고 유익합니다.
