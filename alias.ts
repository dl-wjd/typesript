// any 타입 모든 타입 지양
const starbucks: any = ["123", "123", 123];

// Union 연산자 [or]: |
const num1: string | number = "23";

// Intersection 연산자 [and]: &

// const num2: string & number <- never 타입

const person: { name: string } & { age: number } = {
  age: 21,
  name: "2정",
};
