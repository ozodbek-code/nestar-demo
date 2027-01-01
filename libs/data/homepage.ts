// Static demo data for the homepage. Replace with API data later.

export interface Property {
  id: string;
  type: string;
  title: string;
  desc: string;
  address: string;
  image: string;
  price: string;
  beds: number;
  rooms: number;
  square: number;
  views: number;
  likes: number;
  liked?: boolean;
  top?: boolean;
  rent?: boolean;
  barter?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  type: string;
  image: string;
  properties: number;
  views: number;
  likes: number;
  liked?: boolean;
}

export interface EventData {
  title: string;
  city: string;
  description: string;
  image: string;
}

export const properties: Property[] = [
  { id: "p1", type: "APARTMENT", title: "Skyline Glass Tower", desc: "High floor with a full city view", address: "Songdo, Incheon", image: "/img/banner/types/apartment.webp", price: "520,000", beds: 3, rooms: 5, square: 145, views: 932, likes: 87, top: true },
  { id: "p2", type: "HOUSE", title: "Twilight Family House", desc: "Quiet street with a double garage", address: "Yuseong-gu, Daejeon", image: "/img/banner/types/house.webp", price: "475,000", beds: 4, rooms: 6, square: 198, views: 871, likes: 74, top: true },
  { id: "p3", type: "VILLA", title: "Modern Cube Villa", desc: "Glass villa near the coast", address: "Aewol, Jeju", image: "/img/fiber/img4.jpg", price: "3,200", beds: 5, rooms: 7, square: 260, views: 804, likes: 69, rent: true },
  { id: "t1", type: "APARTMENT", title: "Blue Loft Apartment", desc: "Bright loft close to the subway", address: "Mapo-gu, Seoul", image: "/img/fiber/img7.jpg", price: "185,000", beds: 2, rooms: 3, square: 84, views: 214, likes: 58, liked: true, rent: true },
  { id: "t2", type: "VILLA", title: "Palm Pool Villa", desc: "Private pool and a large garden", address: "Seogwipo, Jeju", image: "/img/banner/types/villa.webp", price: "640,000", beds: 4, rooms: 6, square: 240, views: 198, likes: 51, barter: true },
  { id: "t3", type: "HOUSE", title: "Green Library House", desc: "Fireplace and floor to ceiling books", address: "Suseong-gu, Daegu", image: "/img/fiber/img3.jpg", price: "320,000", beds: 3, rooms: 5, square: 132, views: 176, likes: 44, rent: true, barter: true },
  { id: "t4", type: "APARTMENT", title: "Ocean View Residence", desc: "Wide windows facing the sea", address: "Haeundae-gu, Busan", image: "/img/fiber/img5.jpg", price: "410,000", beds: 3, rooms: 4, square: 118, views: 163, likes: 39, liked: true, rent: true },
  { id: "r1", type: "HOUSE", title: "Wooden Garden Lounge", desc: "Open lounge facing the garden", address: "Jongno-gu, Seoul", image: "/img/fiber/img8.jpg", price: "390,000", beds: 3, rooms: 5, square: 140, views: 342, likes: 91, liked: true, rent: true },
  { id: "r2", type: "APARTMENT", title: "Classic Marble Suite", desc: "Marble living room with a fireplace", address: "Gangnam-gu, Seoul", image: "/img/fiber/img6.jpg", price: "710,000", beds: 4, rooms: 6, square: 210, views: 318, likes: 83, barter: true },
  { id: "r3", type: "APARTMENT", title: "Minimal White Studio", desc: "Simple studio for one person", address: "Seo-gu, Gwangju", image: "/img/fiber/img1.jpg", price: "128,000", beds: 1, rooms: 2, square: 46, views: 287, likes: 72, rent: true },
  { id: "r4", type: "APARTMENT", title: "Smart Student Room", desc: "Compact room with a study desk", address: "Deokjin-gu, Jeonju", image: "/img/fiber/img2.jpg", price: "96,000", beds: 1, rooms: 1, square: 32, views: 251, likes: 65, rent: true, barter: true },
  { id: "m1", type: "VILLA", title: "Royal Garden Mansion", desc: "Two wings with a private entrance", address: "Bomun-dong, Gyeongju", image: "/img/apartmentMain.png", price: "890,000", beds: 6, rooms: 9, square: 380, views: 765, likes: 80, top: true, barter: true },
  { id: "m2", type: "APARTMENT", title: "Grey Wall Residence", desc: "Calm living room with soft light", address: "Yeonsu-gu, Incheon", image: "/img/property/bigImage.png", price: "265,000", beds: 2, rooms: 3, square: 92, views: 402, likes: 47, rent: true },
];

export const trendProperties = [...properties]
  .sort((a, b) => b.likes - a.likes)
  .slice(0, 8);

export const popularProperties = [...properties]
  .sort((a, b) => b.views - a.views)
  .slice(0, 7);

export const topProperties = [...properties]
  .sort((a, b) => Number(b.top ?? false) - Number(a.top ?? false))
  .slice(0, 8);

export const topAgents: Agent[] = [
  { id: "a1", name: "Sofia", type: "AGENT", image: "/img/profile/girl.svg", properties: 24, views: 412, likes: 96, liked: true },
  { id: "a2", name: "Martin", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 18, views: 365, likes: 81 },
  { id: "a3", name: "Jisoo", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 16, views: 338, likes: 77 },
  { id: "a4", name: "Daniel", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 15, views: 301, likes: 70, liked: true },
  { id: "a5", name: "Minho", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 12, views: 274, likes: 63 },
  { id: "a6", name: "Aziza", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 11, views: 250, likes: 58 },
  { id: "a7", name: "Hyunwoo", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 9, views: 216, likes: 49 },
  { id: "a8", name: "Elena", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 8, views: 190, likes: 44 },
  { id: "a9", name: "Rustam", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 6, views: 157, likes: 37 },
  { id: "a10", name: "Yuna", type: "AGENT", image: "/img/profile/defaultUser.svg", properties: 5, views: 121, likes: 30 },
];

export const events: EventData[] = [
  { title: "Paradise City Theme Park", city: "Incheon", description: "Experience magic and wonder in Incheon with a visit to the night-themed indoor theme park Wonderbox at Paradise City!", image: "/img/events/INCHEON.webp" },
  { title: "Taebaeksan Snow Festival", city: "Seoul", description: "If you have the opportunity to travel to South Korea, do not miss the Taebaeksan Snow Festival!", image: "/img/events/SEOUL.webp" },
  { title: "Suseong Lake Event", city: "Daegu", description: "The Suseong Lake Festival is a culture and arts festival held alongside Suseongmot Lake!", image: "/img/events/DAEGU.webp" },
  { title: "Sand Festival", city: "Busan", description: "Haeundae Sand Festival, the nation’s largest eco-friendly exhibition on sand, is held at Haeundae Beach!", image: "/img/events/BUSAN.webp" },
];
