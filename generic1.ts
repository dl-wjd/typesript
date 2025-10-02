// 제한(Constraint) 예시

// type Admin = "슈퍼관리자" | "일반관리자" | "참여자";
// type Customer = "골드" | "실버" | "브론즈";
// type Coffee = "아아" | "아바라" | "두라";

// type User<T extends Admin | Customer> = {
//   name: string;
//   age: number;
//   rank: T;
// };

// const lee: User<Customer> = {
//   name: "이땡땡",
//   age: 21,
//   rank: "브론즈",
// };
