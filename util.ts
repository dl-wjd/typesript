type Product = {
  name: string;
  price: number;
  brand?: string; //?: optional
};

type User = {
  name: string;
  age: number;
  gender: "Male" | "Female";
  email: string;
  nickname: string;
};

// 1.Partial 모두 옵셔널(optional) 바꿔줌
const lee: Partial<User> = {};

//2. Pick 뽑기
const kim: Pick<User, "age" | "email"> = {
  email: "abc",
  age: 21,
};

// Omit
const park: Omit<User, "gender"> = {
  age: 21,
  email: "Park@naver",
  name: "박",
  nickname: "진영",
};

// quiz. {age?:number, email?:string, name?:string}
const quiz: Partial<Pick<User, "age" | "email" | "name">> = {};

//4. recond() 객체 형태 만들기
const choi: Record<"name", string> = { name: "최땡땡" };

// 5. Extract/Exclude
type Rank = "A" | "B" | "C" | "D" | "F";

const myRank: Exclude<Rank, "A"> = "B";
const yourRank: Extract<Rank, "A" | "B"> = "A";

type Test = keyof Product;
