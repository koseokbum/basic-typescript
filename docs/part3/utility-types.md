---
title: 10. 유틸리티 타입 맛보기
---

# 유틸리티 타입 맛보기

TypeScript에는 **기존 타입을 변형해 새 타입을 만드는** 내장 도구들이 있습니다. 유틸리티 타입(utility types)이라 부르며, 모두 9장에서 배운 제네릭 문법(`Partial<User>`)으로 사용합니다. 전부 외울 필요 없이, 실무 빈도가 높은 다섯 개만 익혀 둡니다.

이 장의 공통 재료:

```ts
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}
```

## Partial — 전부 선택 사항으로

`Partial<T>`는 T의 모든 속성을 선택적(`?`)으로 바꿉니다. **"일부만 수정"** 시나리오의 단골입니다.

```ts
function updateUser(id: number, changes: Partial<User>) {
  // changes: { id?: number; name?: string; email?: string; age?: number }
}

updateUser(1, { name: "Ada Lovelace" });        // OK — 바꿀 것만 전달
updateUser(1, { age: 37, email: "a@b.com" });   // OK
updateUser(1, { nickname: "ada" });
// 오류: Object literal may only specify known properties,
//       and 'nickname' does not exist in type 'Partial<User>'.
```

"모든 필드가 선택적인 버전"을 손으로 다시 정의할 필요가 없습니다. 원본 `User`가 바뀌면 `Partial<User>`도 자동으로 따라갑니다 — 이것이 유틸리티 타입의 진짜 가치입니다.

## Pick — 골라 담기

`Pick<T, K>`는 T에서 지정한 속성 K만 뽑아 새 타입을 만듭니다.

```ts
type UserPreview = Pick<User, "id" | "name">;
// { id: number; name: string }

const preview: UserPreview = { id: 1, name: "Ada" };
```

목록 화면에는 요약 정보만 필요할 때처럼, **큰 타입의 부분집합**이 필요한 경우에 씁니다. 두 번째 인수는 7장에서 배운 리터럴 유니언입니다.

## Omit — 빼고 담기

`Omit<T, K>`는 반대로 지정한 속성을 **제외**합니다.

```ts
type UserWithoutEmail = Omit<User, "email">;
// { id: number; name: string; age: number }

// 대표 활용: "생성 요청"에는 서버가 발급할 id가 없다
type NewUser = Omit<User, "id">;

function createUser(data: NewUser): User {
  return { id: Math.floor(Math.random() * 1000), ...data };
}

createUser({ name: "Grace", email: "g@navy.mil", age: 46 });   // id 없이 OK
```

:::tip[Python/R 사용자를 위해]
`Pick`/`Omit`은 데이터 프레임의 열 선택과 같은 발상입니다 — dplyr로 치면 `select(df, id, name)`과 `select(df, -email)`, pandas로 치면 `df[["id", "name"]]`과 `df.drop(columns="email")`. 다만 대상이 데이터가 아니라 **타입**이고, 실행 전에 계산된다는 점이 다릅니다.
:::

## Record — 키-값 구조 만들기

`Record<K, V>`는 "K 타입의 키에 V 타입의 값"인 객체 타입을 만듭니다. Python의 `dict[str, int]` 표기에 해당합니다.

```ts
// 문자열 키 → 숫자 값
const wordCount: Record<string, number> = {
  typescript: 10,
  python: 7,
};

// 키를 리터럴 유니언으로 제한하면 "모든 키 필수"까지 검사
type Level = "debug" | "info" | "error";
const colors: Record<Level, string> = {
  debug: "gray",
  info: "blue",
  error: "red",
};
// "error"를 빠뜨리면 오류 — 설정 누락을 컴파일러가 잡아 준다
```

두 번째 형태가 특히 유용합니다. 새 `Level`을 추가하면 관련 설정 객체들이 일제히 "여기 빠졌다"고 오류를 내 줍니다.

## ReturnType — 함수의 반환 타입 추출

`ReturnType<F>`는 함수 타입 F의 반환 타입을 뽑아냅니다.

```ts
function loadConfig() {
  return { port: 3000, verbose: true };
}

type Config = ReturnType<typeof loadConfig>;
// { port: number; verbose: boolean }

function printConfig(config: Config) { /* ... */ }
```

`typeof loadConfig`는 "값 `loadConfig`의 타입"을 가져오는 연산자입니다(7장의 런타임 `typeof`와 이름만 같고 다른, 타입 문맥 전용 연산자). 함수가 이미 반환 형태를 정의하고 있을 때, 같은 구조를 손으로 또 쓰지 않게 해 줍니다.

## 조합해 쓰기

유틸리티 타입은 서로 겹쳐 쓸 수 있습니다.

```ts
// "id 빼고, 전부 선택 사항" — 수정 폼에 딱 맞는 타입
type UserEditForm = Partial<Omit<User, "id">>;
// { name?: string; email?: string; age?: number }
```

읽는 법: 안쪽부터 — `Omit<User, "id">`로 id를 빼고, 그 결과에 `Partial`을 씌운다.

## 왜 중요한가 — 단일 진실 공급원

유틸리티 타입의 핵심 가치는 **타입 중복 제거**입니다. `User`, `NewUser`, `UserPreview`, `UserEditForm`을 각각 손으로 정의하면, `User`에 필드 하나 추가될 때 네 곳을 고쳐야 하고 하나쯤 빠뜨리기 마련입니다. 유틸리티 타입으로 파생시켜 두면 **원본 하나만 고치면 전부 따라옵니다**. React 프로젝트에서도 "API 타입에서 컴포넌트 props 타입을 파생"하는 식으로 늘 쓰게 됩니다.

## 연습 문제

1. 위 `User`에서 `Pick`으로 `{ name, email }`만 가진 `ContactInfo` 타입을 만들어 보세요.
2. `Record<"mon" | "tue" | "wed", number>` 타입의 "요일별 공부 시간" 객체를 만들고, 요일 하나를 빼먹으면 어떤 오류가 나는지 확인하세요.
3. `Partial<Pick<User, "email" | "age">>`는 어떤 타입일지 먼저 종이에 적어 본 뒤, Playground에서 확인해 보세요.

## 정리

- 유틸리티 타입은 **기존 타입에서 새 타입을 파생**시키는 내장 제네릭입니다.
- `Partial<T>` 전부 선택 사항 / `Pick<T, K>` 골라 담기 / `Omit<T, K>` 빼고 담기 / `Record<K, V>` 키-값 구조 / `ReturnType<F>` 반환 타입 추출.
- 조합이 가능하며, 핵심 가치는 **타입의 단일 진실 공급원 유지**입니다.

## 더 읽어보기

- [Utility Types — Partial](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype) — 공식 레퍼런스 (이 페이지에 모든 유틸리티 타입이 모여 있습니다).
- [Utility Types — Pick](https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys) · [Omit](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys) · [Record](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type) · [ReturnType](https://www.typescriptlang.org/docs/handbook/utility-types.html#returntypetype) — 각 유틸리티의 공식 정의와 예제.
- [Keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html) — 유틸리티 타입의 재료가 되는 `keyof` 연산자.
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) — 이런 유틸리티가 **어떻게 만들어졌는지** 궁금해질 때 읽는 심화 문서.
