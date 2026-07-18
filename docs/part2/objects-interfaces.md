---
title: 5. 객체 타입과 인터페이스
---

# 객체 타입과 인터페이스

프로그램에서 다루는 데이터는 대부분 "이름과 나이를 가진 사용자", "제목과 가격을 가진 상품"처럼 **구조를 가진 객체**입니다. 이 장에서는 객체의 구조를 타입으로 표현하는 방법을 배웁니다.

## 객체 타입 표기

객체 타입은 속성 이름과 각 속성의 타입을 나열해서 씁니다.

```ts
function printUser(user: { name: string; age: number }) {
  console.log(`${user.name} (${user.age}세)`);
}

printUser({ name: "Ada", age: 36 });          // Ada (36세)
printUser({ name: "Grace" });
// 오류: Property 'age' is missing in type '{ name: string; }'
//       but required in type '{ name: string; age: number; }'.
```

`age`를 빠뜨리면 컴파일러가 잡아 줍니다. 그런데 이렇게 타입을 함수 시그니처 안에 직접 쓰면, 같은 구조를 쓰는 곳마다 반복해야 합니다. 그래서 타입에 **이름을 붙입니다**.

## 인터페이스 — 객체 구조에 이름 붙이기

```ts
interface User {
  name: string;
  age: number;
}

function printUser(user: User) {
  console.log(`${user.name} (${user.age}세)`);
}

const ada: User = { name: "Ada", age: 36 };
printUser(ada);
```

이제 `User`라는 이름을 여러 곳에서 재사용할 수 있고, 구조가 바뀌면 인터페이스만 고치면 됩니다.

:::tip[Python/R 사용자를 위해]
`interface`는 Python의 `dataclass`나 `TypedDict`, Pydantic 모델에 해당하는 역할을 합니다.

```python
# Python (TypedDict)
class User(TypedDict):
    name: str
    age: int
```

큰 차이: TypeScript 인터페이스는 **컴파일 후 완전히 사라집니다**. 클래스나 생성자가 아니라 순수한 "형태 설명"입니다. 실행 시점에 `User`라는 것은 존재하지 않으며, 검증 코드도 만들어지지 않습니다(런타임 검증이 필요하면 Zod 같은 라이브러리를 씁니다 — 13장 참고). R로 치면 "데이터 프레임의 열 이름과 타입 규약을 문서 대신 컴파일러가 검사해 주는 것"이라 생각하면 됩니다.
:::

## 선택적 속성 — ?

있어도 되고 없어도 되는 속성은 이름 뒤에 `?`를 붙입니다.

```ts
interface User {
  name: string;
  age: number;
  email?: string;    // 있어도 되고 없어도 됨
}

const ada: User = { name: "Ada", age: 36 };            // OK
const grace: User = { name: "Grace", age: 46, email: "grace@navy.mil" };  // OK
```

선택적 속성을 읽으면 타입이 `string | undefined`가 됩니다. 즉, **쓰기 전에 존재 확인을 강제**합니다.

```ts
function contact(user: User) {
  console.log(user.email.toUpperCase());
  // 오류: 'user.email' is possibly 'undefined'.

  if (user.email !== undefined) {
    console.log(user.email.toUpperCase());   // OK
  }
}
```

## 읽기 전용 속성 — readonly

한 번 만들면 바꿀 수 없어야 하는 속성에는 `readonly`를 붙입니다.

```ts
interface User {
  readonly id: number;
  name: string;
}

const ada: User = { id: 1, name: "Ada" };
ada.name = "Ada Lovelace";   // OK
ada.id = 2;
// 오류: Cannot assign to 'id' because it is a read-only property.
```

## 인터페이스 확장 — extends

기존 인터페이스에 속성을 더한 새 인터페이스를 만들 수 있습니다.

```ts
interface User {
  name: string;
  age: number;
}

interface Admin extends User {
  permissions: string[];
}

const root: Admin = { name: "Root", age: 30, permissions: ["all"] };
```

`Admin`은 `User`의 모든 속성 + `permissions`를 가집니다. 공통 구조를 한 번만 정의하는 수단입니다.

## 타입 별칭 — type

타입에 이름을 붙이는 또 다른 방법으로 **타입 별칭(type alias)**&#8203;이 있습니다.

```ts
type User = {
  name: string;
  age: number;
};
```

객체 타입에 대해서는 `interface`와 거의 같게 동작합니다. 하지만 `type`은 객체가 아닌 타입에도 이름을 붙일 수 있어 더 범용적입니다.

```ts
type UserId = number;                    // 원시 타입에 별명
type Point = [number, number];           // 튜플
type Status = "active" | "inactive";     // 유니언 (7장)
```

**어느 것을 쓸까?** 공식 문서의 권고는 "취향의 문제이나, 우선 `interface`를 쓰고 `type`이 필요할 때 바꾸라"입니다. 실용적인 기준:

- 객체의 구조 정의 → `interface` (확장·선언 병합 등 객체 전용 기능이 풍부)
- 유니언, 튜플, 원시 타입 별명 → `type` (interface로는 불가능)

팀·프로젝트에 규칙이 있으면 그것을 따르면 됩니다. 기능 차이가 문제 되는 경우는 기초 단계에서는 거의 만나지 않습니다.

## 구조적 타이핑 — 이름이 아니라 모양

TypeScript 타입 시스템의 중요한 철학 하나를 소개합니다. TypeScript는 타입의 **이름**이 아니라 **구조(모양)**&#8203;를 비교합니다.

```ts
interface Point {
  x: number;
  y: number;
}

function printPoint(p: Point) {
  console.log(`(${p.x}, ${p.y})`);
}

const location = { x: 3, y: 7 };   // Point라고 선언한 적 없음
printPoint(location);              // OK! 모양이 맞으면 통과
```

`location`은 `Point`를 언급조차 하지 않았지만, `x: number`와 `y: number`를 가지고 있으므로 `Point`로 취급됩니다. 이를 **구조적 타이핑(structural typing)** 또는 "덕 타이핑(오리처럼 걷고 오리처럼 울면 오리다)"이라고 부릅니다. Java 등의 명목적(nominal) 타입 시스템과 구별되는 특징이며, Python의 덕 타이핑 문화를 정적 검사로 옮겨 온 것이라 볼 수 있습니다.

## 연습 문제

1. 책을 표현하는 `Book` 인터페이스를 만드세요 — `title: string`, `pages: number`, 선택적 속성 `translator?: string`, 읽기 전용 `isbn: readonly`. 그리고 `Book` 값을 하나 만들어 보세요.
2. `isbn`을 수정하려 해 보고 오류 메시지를 확인하세요.
3. `Book`을 확장한 `Ebook` 인터페이스(`fileSizeMb: number` 추가)를 만들어 보세요.

## 정리

- 객체 구조는 `interface`(또는 `type`)로 이름 붙여 재사용합니다.
- `?`는 선택적 속성 — 읽을 때 `undefined` 확인을 강제합니다.
- `readonly`는 재할당 금지 속성입니다.
- `extends`로 인터페이스를 확장합니다.
- 객체 구조는 `interface`, 그 외(유니언·튜플 등)는 `type` — 이것이 무난한 출발 규칙입니다.
- TypeScript는 이름이 아니라 **모양**으로 타입을 비교합니다(구조적 타이핑).

## 더 읽어보기

- [Everyday Types — Object Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#object-types) — 객체 타입과 선택적 속성 기초.
- [Everyday Types — Interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#interfaces) — 인터페이스 기초.
- [Everyday Types — Differences Between Type Aliases and Interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces) — 공식 문서의 type vs interface 비교표.
- [Object Types — readonly Properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties) — readonly의 정확한 의미(얕은 불변).
- [Object Types — Extending Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#extending-types) — extends와 교차 타입.
- [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html) — 구조적 타이핑의 원리(심화).
