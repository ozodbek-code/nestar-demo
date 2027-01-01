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
