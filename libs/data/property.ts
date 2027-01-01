// Static demo data for the property page. Replace with API data later.
import { properties as allProperties } from "./homepage";

export const properties = allProperties.slice(0, 9);

export const locations = [
  "SEOUL",
  "BUSAN",
  "INCHEON",
  "DAEGU",
  "GYEONGJU",
  "GWANGJU",
  "CHONJU",
  "DAEJON",
  "JEJU",
];

export const propertyTypes = ["APARTMENT", "VILLA", "HOUSE"];

export const options = ["Barter", "Rent"];

export const counts = ["Any", "1", "2", "3", "4", "5+"];

export const squares = [0, 25, 50, 75, 100, 125, 150, 200, 300, 500];

// Property detail page
export const findProperty = (id?: string | string[]) =>
  allProperties.find((property) => property.id === id) ?? allProperties[0];

export const similarProperties = (id: string) =>
  allProperties.filter((property) => property.id !== id).slice(0, 6);

export const propertyDetail = {
  date: "2026-12-20",
  year: 2019,
  images: [
    "/img/property/sub1.png",
    "/img/property/sub2.png",
    "/img/property/sub3.png",
    "/img/property/sub4.png",
  ],
  floorPlan: "/img/property/floorPlan.png",
};

export interface ReviewData {
  id: string;
  name: string;
  image: string;
  date: string;
  content: string;
}

export const reviews: ReviewData[] = [
  { id: "c1", name: "Martin", image: "/img/profile/defaultUser.svg", date: "2026-12-27", content: "Very clean and bright. The rooms are bigger than they look in the photos." },
  { id: "c2", name: "Aziza", image: "/img/profile/defaultUser.svg", date: "2026-12-24", content: "Great location, the subway and shops are only a few minutes away." },
  { id: "c3", name: "Jisoo", image: "/img/profile/defaultUser.svg", date: "2026-12-21", content: "The agent answered all of my questions quickly. Recommended!" },
];
