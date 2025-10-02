// 회사 직급
type Position = "사장" | "부장" | "차장" | "과장";
const leejeongPosition: Position = "사장";

// 방향키
type Direction = "up" | "down" | "left" | "right";
const directionKey: Direction = "up";

// 맥도날드 세트
// type SetMenu = {
//   Burger: "상하이" | "1955" | "빅맥" | "치즈";
//   Side: "감튀" | "코슬" | "치즈스틱";
//   Beverage: "코크" | "제로코크" | "환타" | "스프라이트";
// };
// const mySet: SetMenu = {
//   Burger: "상하이",
//   Side: "감튀",
//   Beverage: "제로코크",
// };

// 서브웨이
// 빵: 플랫 브래드 , 허드오트 ,화이트
// 치즈: 슈레드 아메리칸 모짜렐라,
// 야채 : 양파 피망 토마토 올리브 양상추 할라피뇨
// 소스 : 마요네즈 랜치 스위트어니언 허니머스타드 소금

type Subway = {
  bread: "플랫 브래드" | "허니오트" | "화이트";
  cheese: "슈레드" | "아메리칸" | "모짜렐라";
  vegetables: ("양파" | "피망" | "토마토" | "올리브" | "양상추" | "할라피뇨")[];
  source: ("마요네즈" | "랜치" | "스위트어니언" | "허니머스타드" | "소금")[];
};
// 타입으로 야채 소스 배열로 해줘야 여러가지를있음

const mySubway: Subway = {
  bread: "화이트",
  cheese: "모짜렐라",
  vegetables: ["양상추"],
  source: ["랜치"],
};
