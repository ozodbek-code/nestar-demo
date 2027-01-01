// Static demo data for My Page. Replace with the logged-in user later.
import { articles } from "./community";
import { properties, topAgents } from "./homepage";

export const user = {
  name: "Sofia",
  phone: "+82 10 0000 0000",
  address: "Mapo-gu, Seoul",
  type: "AGENT",
  image: "/img/profile/girl.svg",
};

const dates = ["2026-12-28", "2026-12-20", "2026-12-11", "2026-11-30", "2026-11-17"];

const listings = (from: number, to: number) =>
  properties
    .slice(from, to)
    .map((property, index) => ({ ...property, date: dates[index] }));

export const myProperties = {
  ACTIVE: listings(0, 5),
  SOLD: listings(9, 12),
};

export type PropertyStatus = keyof typeof myProperties;
export type Listing = (typeof myProperties)["ACTIVE"][number];

export const myFavorites = properties.filter((property) => property.liked);

export const recentlyVisited = properties.slice(3, 9);

export const myArticles = articles.filter(
  (article) => article.author === user.name,
);

export interface Follow {
  id: string;
  name: string;
  image: string;
  followers: number;
  followings: number;
  likes: number;
  liked: boolean;
  following: boolean;
}

const people: Follow[] = topAgents.slice(1).map((agent, index) => ({
  id: agent.id,
  name: agent.name,
  image: agent.image,
  followers: 48 - index * 4,
  followings: 12 + index * 3,
  likes: agent.likes,
  liked: agent.liked ?? false,
  following: index % 2 === 0,
}));

export const followers = people.slice(0, 5);

export const followings = people.filter((person) => person.following);

export const menu = [
  {
    title: "MANAGE LISTINGS",
    items: [
      { category: "addProperty", label: "Add Property", icon: "/img/icons/newTab.svg" },
      { category: "myProperties", label: "My Properties", icon: "/img/icons/home.svg" },
      { category: "myFavorites", label: "My Favorites", icon: "/img/icons/like.svg" },
      { category: "recentlyVisited", label: "Recently Visited", icon: "/img/icons/search.svg" },
      { category: "followers", label: "My Followers", icon: "/img/icons/followers.png" },
      { category: "followings", label: "My Followings", icon: "/img/icons/followings.png" },
    ],
  },
  {
    title: "COMMUNITY",
    items: [
      { category: "myArticles", label: "Articles", icon: "/img/icons/discovery.svg" },
      { category: "writeArticle", label: "Write Article", icon: "/img/icons/newTab.svg" },
    ],
  },
  {
    title: "MANAGE ACCOUNT",
    items: [
      { category: "myProfile", label: "My Profile", icon: "/img/icons/user.svg" },
    ],
  },
];
