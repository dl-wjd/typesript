// 타입을 미리 정해주기
type Student = { name: string; age: number; major: string };

const lee: Student = {
  name: "2장",
  age: 22,
  major: "컴공",
};

// quiz: priduct 타입 정의
// name, price, kcal
type Product = { name: string; price: number; kcal: number };
type Coffee = { bean: string; ingredients: string };

const bread: Product = {
  name: "단팥빵",
  price: 3500,
  kcal: 300,
};

const coffee: Product & Coffee = {
  name: "아아",
  price: 2000,
  kcal: 3,
  bean: "블러딩",
  ingredients: "고소하고 산미 없는 원두",
};
