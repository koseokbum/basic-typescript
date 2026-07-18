---
title: 13. 비동기 프로그래밍과 타입
---

# 비동기 프로그래밍과 타입

네트워크 요청, 파일 읽기, 타이머 — JavaScript 세계의 핵심 작업들은 **비동기**입니다. React로 가면 "API에서 데이터 받아와 화면에 그리기"가 일상이 되므로, 비동기와 그 타입 표현은 피해 갈 수 없는 기초입니다.

## 왜 비동기인가

JavaScript는 기본적으로 **한 번에 한 가지 일**만 하는 단일 스레드 언어입니다. 네트워크 응답을 기다리는 3초 동안 프로그램 전체가 멈춰 있을 수는 없으니, "요청을 걸어 두고 다른 일을 하다가, 결과가 오면 이어서 처리"하는 방식을 씁니다. 이때 "나중에 도착할 값"을 표현하는 것이 **Promise**입니다.

:::tip[Python/R 사용자를 위해]
Python의 `asyncio`(`async def`/`await`)를 써 봤다면 개념이 그대로입니다 — `Promise`는 Python의 `awaitable`/`Future`, R로 치면 `{promises}` 패키지의 promise에 해당합니다. 큰 차이는 **기본값**입니다. Python에서 asyncio는 선택 사항이지만, JavaScript에서 네트워크·파일 작업은 처음부터 전부 비동기입니다. 피해 갈 수 없어서 오히려 빨리 익숙해집니다.
:::

## Promise 타입 — 나중에 도착할 T

`Promise` 자체가 제네릭입니다. 9장에서 배운 그대로, 꺾쇠 안이 "나중에 도착할 값의 타입"입니다.

```ts
// "1초 후에 string이 도착한다"
function fetchGreeting(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("안녕하세요!"), 1000);
  });
}
```

`Promise` 값 자체는 아직 문자열이 아닙니다. "문자열이 도착할 것이라는 약속"이므로, 문자열처럼 쓰려 하면 오류가 납니다.

```ts
const p = fetchGreeting();
p.toUpperCase();
// 오류: Property 'toUpperCase' does not exist on type 'Promise<string>'.
```

값을 꺼내는 도구가 `await`입니다.

## async / await

```ts
async function main() {
  const greeting = await fetchGreeting();   // greeting: string
  console.log(greeting.toUpperCase());      // OK — 이제 진짜 문자열
}

main();
```

- `await` — Promise가 완료될 때까지 기다렸다가 **안의 값**을 꺼냅니다. `Promise<string>`에 await하면 `string`이 됩니다.
- `async` — `await`를 쓰는 함수에 붙이는 표시. **async 함수의 반환 타입은 자동으로 Promise**가 됩니다.

```ts
async function getNumber(): Promise<number> {
  return 42;    // 42를 반환해도 실제로는 Promise<number>
}
```

문법은 Python과 거의 같습니다 — `async def`가 `async function`이 되었을 뿐입니다.

## 실전: fetch로 API 호출하기

`fetch`는 HTTP 요청을 보내는 표준 함수입니다(브라우저와 Node.js 모두 내장). Python의 `requests.get`, R의 `httr2::req_perform`에 해당합니다.

```ts
interface Post {
  id: number;
  title: string;
  body: string;
}

async function fetchPost(id: number): Promise<Post> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = (await response.json()) as Post;
  return data;
}

const post = await fetchPost(1);
console.log(post.title);      // 타입 안전하게 접근
```

읽어 볼 지점:

- `await fetch(...)` — 응답 도착까지 대기. `response.ok` 확인은 좋은 습관입니다(404여도 fetch는 실패로 치지 않습니다).
- `response.json()`의 반환 타입은 `Promise<any>`입니다. **네트워크 저편에서 온 데이터의 형태를 컴파일러는 알 수 없기** 때문입니다.
- `as Post` — **타입 단언(type assertion)**. "이 값을 Post로 취급하라"고 컴파일러에게 개발자가 보증하는 문법입니다.

:::caution[as는 검증이 아니라 선언입니다]
`as Post`는 실행 시점에 아무 검사도 하지 않습니다. 서버가 다른 형태를 보내면 그대로 통과되어 나중에 터집니다. 타입 소거(1장)를 기억하세요 — 타입은 컴파일 타임에만 존재합니다. 외부 데이터를 **실행 시점에 실제로 검증**하고 싶어지면 [Zod](https://zod.dev/) 같은 스키마 검증 라이브러리를 쓰는데(React 생태계 표준에 가깝습니다), 기초 단계에서는 "as는 편하지만 위험할 수 있다"만 기억해도 충분합니다.
:::

## 오류 처리 — try/catch

비동기 작업은 실패할 수 있습니다. `await`에서 발생한 오류는 `try`/`catch`로 잡습니다.

```ts
async function safeMain() {
  try {
    const post = await fetchPost(1);
    console.log(post.title);
  } catch (error) {
    // error의 타입은 unknown — 확인 후 사용 (4장의 unknown!)
    if (error instanceof Error) {
      console.error("실패:", error.message);
    }
  }
}
```

`catch`의 `error`가 `unknown`인 것에 주목하세요. JavaScript에서는 무엇이든 throw할 수 있으므로, TypeScript는 "확인 전에는 못 쓴다"는 원칙을 여기서도 지킵니다. `instanceof Error`가 내로잉(7장) 역할을 합니다. Python의 `try/except`, R의 `tryCatch`와 같은 자리의 도구입니다.

## 병렬 실행 맛보기 — Promise.all

여러 요청을 **동시에** 보내고 모두 기다리기:

```ts
const [post1, post2] = await Promise.all([fetchPost(1), fetchPost(2)]);
// post1: Post, post2: Post — 타입도 정확히 풀려 나온다
```

순서대로 `await`하면 요청 시간이 더해지지만(직렬), `Promise.all`은 가장 느린 것만큼만 걸립니다(병렬). 데이터를 여러 소스에서 모을 때 기본 도구입니다.

## 연습 문제

1. `delay(ms: number): Promise<void>` 함수를 만드세요 — `setTimeout`을 감싸서 ms 밀리초 후 완료되는 Promise를 반환합니다. `await delay(1000)`으로 테스트하세요.
2. `fetchPost`를 참고해, `https://jsonplaceholder.typicode.com/users/1`에서 사용자를 받아 오는 `fetchUser`를 작성하세요. `User` 인터페이스는 `id`, `name`, `email` 세 필드만 정의해 보세요 (응답에 더 많은 필드가 있어도 됩니다 — 구조적 타이핑!).
3. `Promise.all`로 사용자 1, 2, 3을 동시에 받아 이름만 출력해 보세요.

## 정리

- `Promise<T>`는 "나중에 도착할 T". `await`로 안의 값을 꺼내고, `await`를 쓰는 함수에는 `async`를 붙입니다.
- async 함수의 반환 타입은 항상 `Promise<...>`입니다.
- `response.json()`은 `any`를 주므로, 인터페이스 + `as`(간편하나 무검증) 또는 스키마 검증(엄밀)으로 타입을 부여합니다.
- `catch`의 오류는 `unknown` — `instanceof Error`로 내로잉 후 사용합니다.
- `Promise.all`로 병렬 실행합니다.

## 더 읽어보기

- [MDN — Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) — Promise 개념의 표준 해설.
- [MDN — async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) — async/await 문법 상세.
- [MDN — Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — fetch 사용법 전반.
- [Everyday Types — Type Assertions](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions) — `as`의 공식 설명과 한계.
- [Zod 공식 문서](https://zod.dev/) — 외부 데이터 런타임 검증이 필요해졌을 때.
