---
title: 8. 클래스
---

# 클래스

JavaScript의 클래스 문법에 TypeScript가 무엇을 더해 주는지 살펴봅니다. 미리 말해 두면 — React 중심의 현대 프런트엔드 코드는 클래스보다 **함수와 인터페이스**를 많이 씁니다. 그래도 클래스는 라이브러리 코드에서 자주 만나고, 접근 제한자 등 TypeScript 고유 기능이 있으므로 기본기는 갖춰 둡시다.

## 기본형

```ts
class Counter {
  count: number = 0;          // 속성 선언 + 초깃값

  increment(): void {
    this.count += 1;
  }
}

const c = new Counter();
c.increment();
console.log(c.count);         // 1
```

TypeScript 클래스에서는 **속성을 미리 선언**해야 합니다. 선언하지 않은 속성에 접근하면 오류입니다.

```ts
c.total = 10;
// 오류: Property 'total' does not exist on type 'Counter'.
```

:::tip[Python/R 사용자를 위해]
Python 클래스와 대응 관계:

| Python | TypeScript |
|---|---|
| `def __init__(self, name):` | `constructor(name: string) {` |
| `self.name = name` | `this.name = name` |
| `def area(self):` | `area(): number {` |
| `Counter()` | `new Counter()` — `new` 필수 |

`self`를 매개변수로 받지 않고 `this`를 그냥 쓴다는 점, 인스턴스 생성에 `new`가 필요하다는 점이 다릅니다. R의 R6 클래스(`R6Class`, `self$...`)를 써 봤다면 구조가 거의 같다고 느낄 것입니다. S3/S4의 제네릭 함수 방식과는 다른, "데이터와 메서드를 한 객체에 묶는" 방식입니다.
:::

## 생성자

```ts
class Rectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  area(): number {
    return this.width * this.height;
  }
}

const r = new Rectangle(3, 4);
console.log(r.area());        // 12
```

"선언하고, 매개변수로 받고, 할당하고" — 같은 이름을 세 번 쓰는 게 번거롭지요. TypeScript에는 지름길이 있습니다.

## 매개변수 속성 — 3줄을 1줄로

생성자 매개변수에 접근 제한자를 붙이면, 선언과 할당이 자동으로 이루어집니다.

```ts
class Rectangle {
  constructor(
    public width: number,
    public height: number,
  ) {}

  area(): number {
    return this.width * this.height;
  }
}
```

위의 `Rectangle`과 완전히 같은 클래스입니다. TypeScript 고유 문법이며 실무에서 매우 흔합니다.

## 접근 제한자 — public, private, readonly

속성과 메서드의 공개 범위를 선언할 수 있습니다.

```ts
class BankAccount {
  private balance: number = 0;        // 클래스 내부에서만 접근 가능

  constructor(public readonly owner: string) {}   // 공개 + 읽기 전용

  deposit(amount: number): void {
    if (amount <= 0) throw new Error("입금액은 양수여야 합니다");
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const acc = new BankAccount("Ada");
acc.deposit(1000);
console.log(acc.getBalance());   // 1000

acc.balance = 9999999;
// 오류: Property 'balance' is private and only accessible within class 'BankAccount'.
```

- `public` — 어디서나 접근 가능(기본값이라 보통 생략).
- `private` — 클래스 내부에서만. "잔액은 반드시 `deposit`을 거쳐라" 같은 불변 조건을 지키는 수단입니다.
- `protected` — 클래스 자신 + 상속받은 클래스에서만.
- `readonly` — 생성 후 변경 금지.

Python의 `_밑줄` 관례("건드리지 말아 주세요")가 TypeScript에서는 컴파일러가 막아 주는 규칙이 됩니다. 단, `private`도 타입 소거와 함께 사라지므로 **실행 시점 보안 장치는 아닙니다** — 어디까지나 개발 단계의 규율입니다(진짜 런타임 은닉이 필요하면 JS 표준 `#필드`를 씁니다).

## implements — 인터페이스 이행 약속

클래스가 특정 인터페이스의 형태를 갖추었음을 선언하고 검사받을 수 있습니다.

```ts
interface Greeter {
  greet(name: string): string;
}

class KoreanGreeter implements Greeter {
  greet(name: string): string {
    return `안녕하세요, ${name}님`;
  }
}

class BrokenGreeter implements Greeter {
  // 오류: Class 'BrokenGreeter' incorrectly implements interface 'Greeter'.
  //       Property 'greet' is missing in type 'BrokenGreeter'
  //       but required in type 'Greeter'.
}
```

5장의 구조적 타이핑을 떠올리면 `implements` 없이도 모양만 맞으면 `Greeter`로 쓸 수 있습니다. 그래도 `implements`를 쓰면 "이 인터페이스를 따르겠다"는 의도가 문서화되고, 빠뜨린 메서드를 클래스 정의 지점에서 바로 알려 줍니다.

## 상속 — extends

```ts
class Animal {
  constructor(public name: string) {}
  move(): void {
    console.log(`${this.name}이(가) 움직입니다`);
  }
}

class Dog extends Animal {
  bark(): void {
    console.log(`${this.name}: 멍멍!`);
  }
}

const d = new Dog("바둑이");
d.move();    // 바둑이이(가) 움직입니다  (부모에게 물려받음)
d.bark();    // 바둑이: 멍멍!
```

부모 생성자를 확장할 때는 `super()`를 먼저 호출해야 합니다. 깊은 상속 계층은 현대 JS/TS에서 선호되지 않으니, "이런 문법이 있다" 수준으로 알아 두면 충분합니다.

## 연습 문제

1. `Temperature` 클래스를 만드세요 — `private celsius: number`를 생성자 매개변수 속성으로 받고, `toFahrenheit(): number` 메서드와 `getCelsius(): number` 메서드를 제공합니다.
2. 외부에서 `t.celsius`에 접근해 보고 오류를 확인하세요.
3. `interface Shape { area(): number }`를 정의하고, 이를 `implements`하는 `Circle` 클래스(반지름을 매개변수 속성으로)를 작성해 보세요.

## 정리

- 클래스 속성은 미리 선언해야 하며, 생성자 매개변수에 `public`/`private` 등을 붙이면 선언+할당이 한 번에 됩니다(매개변수 속성).
- `private`은 불변 조건을 지키는 개발 단계의 규율입니다(런타임 은닉 아님).
- `implements`로 인터페이스 이행을 검사받을 수 있습니다.
- 현대 TS 코드(특히 React)는 클래스보다 함수 + 인터페이스 중심임을 기억하세요.

## 더 읽어보기

- [Classes — Fields](https://www.typescriptlang.org/docs/handbook/2/classes.html#fields) — 속성 선언과 초기화 검사.
- [Classes — Member Visibility](https://www.typescriptlang.org/docs/handbook/2/classes.html#member-visibility) — public/protected/private 상세.
- [Classes — Parameter Properties](https://www.typescriptlang.org/docs/handbook/2/classes.html#parameter-properties) — 매개변수 속성.
- [Classes — implements Clauses](https://www.typescriptlang.org/docs/handbook/2/classes.html#implements-clauses) — implements의 의미와 주의점.
- [MDN — Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) — JavaScript 클래스 문법 자체의 복습이 필요할 때.
