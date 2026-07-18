---
title: 14. React를 향해
---

# React를 향해

이 책의 마지막 학습 장입니다. 지금까지 배운 TypeScript 기초가 React에서 **정확히 어떻게 쓰이는지** 미리 보고, 다음 학습 로드맵을 그립니다. 이 장의 목표는 React를 가르치는 것이 아니라, "이미 배운 것으로 React 코드를 읽을 수 있다"는 것을 확인하는 것입니다.

## JSX/TSX — HTML을 닮은 표현식

React 코드의 첫인상은 "JavaScript 안에 HTML이 들어 있다"입니다.

```tsx title="Greeting.tsx"
function Greeting() {
  const name = "Ada";
  return <p>안녕하세요, {name}님!</p>;
}
```

이 HTML 닮은 문법이 **JSX**이고, TypeScript 파일에서 쓰면 확장자가 `.tsx`가 됩니다. 중요한 것: JSX는 마법이 아니라 **함수 호출로 컴파일되는 표현식**입니다. 값이므로 변수에 담고, 반환하고, 배열에 넣을 수 있습니다. 중괄호 `{name}` 안에는 아무 표현식이나 들어갑니다 — 템플릿 리터럴의 `${name}`과 같은 감각입니다.

:::tip[R 사용자를 위해]
R Shiny를 써 봤다면 `div(p("안녕하세요"))`처럼 R 함수로 UI를 조립해 본 경험이 있을 것입니다. JSX는 정확히 같은 일("코드로 UI 구조 만들기")을 HTML을 닮은 문법으로 하는 것입니다. Quarto/R Markdown이 문서를 코드로 만들 듯, React는 화면을 코드로 만듭니다.
:::

## 컴포넌트 = 함수, props = 매개변수

React의 핵심 단위인 **컴포넌트**는 그냥 **함수**입니다. 입력을 **props**라는 객체 하나로 받습니다.

```tsx
interface GreetingProps {
  name: string;
  formal?: boolean;      // 5장의 선택적 속성!
}

function Greeting({ name, formal }: GreetingProps) {
  return <p>{formal ? "안녕하십니까" : "안녕"}, {name}님</p>;
}

// 사용 — HTML 속성처럼 전달
<Greeting name="Ada" formal />
<Greeting name="Grace" />
<Greeting />
// 오류: Property 'name' is missing in type '{}' but required in type 'GreetingProps'.
```

여기서 이 책의 내용이 총출동합니다.

- props 타입은 **인터페이스**로 정의합니다(5장). `?`로 선택적 props를 표현합니다.
- `{ name, formal }`은 **구조 분해(destructuring)** — 객체에서 속성을 꺼내며 매개변수로 받는 JS 문법입니다.
- `name`을 빠뜨리면 컴파일 오류 — 6장에서 본 "인수 검사"가 UI 조립에도 적용되는 것입니다. **이것이 React에서 TypeScript를 쓰는 가장 큰 이유입니다.** 컴포넌트를 잘못 쓰는 실수가 실행 전에 잡힙니다.

## 상태와 제네릭 — useState

React 컴포넌트가 기억하는 값(상태)은 `useState`로 만듭니다. 시그니처가 낯익을 것입니다.

```tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);          // count: number로 추론
  const [name, setName] = useState<string | null>(null);   // 명시적 타입 인수

  return <button onClick={() => setCount(count + 1)}>{count}회 클릭</button>;
}
```

- `useState(0)` — 초깃값 `0`에서 `number`가 **추론**됩니다(9장의 제네릭 추론 그대로).
- `useState<string | null>(null)` — 초깃값만으로 부족하면 타입 인수를 **명시**합니다. `null`만 주면 타입이 `null`로 굳어 버리니 "나중엔 string이 된다"를 알려 주는 것 — 7장의 유니언이 여기서 쓰입니다.
- `[count, setCount]` — 배열 구조 분해. `useState`는 `[값, 갱신함수]` 튜플을 반환합니다(9장에서 본 튜플 타입).
- `() => setCount(count + 1)` — 이벤트 핸들러로 넘기는 화살표 함수(6장).

## 데이터 받아와 그리기 — 모든 것의 종합

React의 가장 흔한 패턴을 미리 봅니다. 아직 다 이해할 필요는 없고, **아는 조각이 몇 개나 보이는지** 세어 보세요.

```tsx
interface Post {
  id: number;
  title: string;
}

function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = (await res.json()) as Post[];
      setPosts(data);
    }
    load();
  }, []);

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

인터페이스(5장), 제네릭 타입 인수 `Post[]`(9장), async/await와 fetch, `as`(13장), `map`과 화살표 함수(6장) — 새로 등장한 것은 `useEffect`(부수 효과 실행 시점 제어)뿐입니다. **TypeScript 기초가 곧 React 준비**였다는 뜻입니다.

## 학습 로드맵

React로 나아가는 추천 순서입니다.

1. **공식 튜토리얼로 React 개념 익히기** — [react.dev의 Quick Start](https://react.dev/learn)와 [Tutorial: Tic-Tac-Toe](https://react.dev/learn/tutorial-tic-tac-toe). 컴포넌트, props, 상태의 사고방식을 익힙니다.
2. **TypeScript와 함께 쓰는 법** — [Using TypeScript (react.dev)](https://react.dev/learn/typescript). props 타입, 이벤트 타입, 훅 타입을 공식 문서가 직접 다룹니다. [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)를 곁에 두면 "이 상황엔 무슨 타입?"이 대부분 해결됩니다.
3. **Vite로 실제 프로젝트 시작** — `npm create vite@latest my-app -- --template react-ts`로 React+TS 프로젝트가 즉시 만들어집니다. 작은 것(할 일 목록, 데이터 대시보드)을 직접 만들어 보세요.
4. **그다음** — 라우팅(React Router), 서버 상태(TanStack Query), 스키마 검증(Zod)을 필요해질 때 하나씩. 풀스택이 궁금해지면 Next.js로.

데이터 분석 배경을 살린다면, "R/Python으로 분석한 결과를 JSON으로 내보내고 React로 인터랙티브 대시보드 만들기"가 훌륭한 첫 프로젝트입니다.

## 정리

- JSX는 함수 호출로 컴파일되는 표현식이고, `.tsx` 파일에서 씁니다.
- 컴포넌트는 함수, props는 인터페이스로 타입을 붙인 매개변수 객체입니다. **props 오용이 컴파일에서 잡히는 것**이 React+TS의 핵심 가치입니다.
- `useState`는 제네릭 함수 — 추론에 맡기거나 `useState<T>()`로 명시합니다.
- 이 책에서 배운 기초(인터페이스, 유니언, 제네릭, async)가 React 코드의 부품 그 자체입니다.

## 더 읽어보기

- [react.dev — Quick Start](https://react.dev/learn) — React 공식 입문.
- [react.dev — Using TypeScript](https://react.dev/learn/typescript) — React 공식 TypeScript 가이드.
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/) — 커뮤니티 표준 참고서. props/훅/이벤트 타입 패턴 총정리.
- [Vite — Getting Started](https://vite.dev/guide/) — react-ts 템플릿으로 프로젝트 만들기.
- [TypeScript Handbook — JSX](https://www.typescriptlang.org/docs/handbook/jsx.html) — TS가 JSX를 다루는 방식(심화).
