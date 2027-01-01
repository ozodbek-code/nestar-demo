// Bu fayl backenddan kelgan ma'lumotni sahifalar tushunadigan ko'rinishga o'tkazadi.
// Backend:  { propertyTitle, propertyPrice: 1180000, propertyImages: [...] }
// Kartalar: { title, price: "1,180,000", image: "http://..." }
import type { SyntheticEvent } from "react";
import { Property as CardProperty, topAgents } from "./data/homepage";
import { user } from "./data/mypage";
import { findProperty, propertyDetail } from "./data/property";
import { Property, PropertyListItem } from "./types/property/property";

// Backend manzili: rasmlar ham shu serverdan olinadi
const API_URL = "http://localhost:3007";

// Rasm topilmasa, uning o'rniga ko'rsatiladigan zaxira rasm
export const FALLBACK_IMAGE = "/img/property/bigImage.png";

// <img> yuklanmay qolsa (masalan, 404), zaxira rasmni qo'yadi
export const showFallbackImage = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.onerror = null; // cheksiz takrorlanishning oldini oladi
  event.currentTarget.src = FALLBACK_IMAGE;
};

// MongoDB id 24 ta belgidan iborat bo'ladi. Demo id'lar esa "p1", "t2" kabi.
export const isMongoId = (id: string) => /^[0-9a-f]{24}$/i.test(id);

// Backenddagi rasm yo'llarini ("uploads/...") to'liq manzilga aylantiradi
const toImages = (images: string[]) =>
  images.length
    ? images.map((image) => `${API_URL}/${image}`)
    : [FALLBACK_IMAGE];

// Backenddagi bitta uyni karta uchun kerakli ko'rinishga o'tkazadi
export const toCard = (data: PropertyListItem | Property): CardProperty => {
  // Manzilda shahar nomi bo'lmasa, uni oxiriga qo'shamiz
  const hasCity = data.propertyAddress
    .toUpperCase()
    .includes(data.propertyLocation);

  return {
    id: data._id,
    type: data.propertyType,
    title: data.propertyTitle,
    desc: data.propertyDesc ?? "No description",
    address: hasCity
      ? data.propertyAddress
      : `${data.propertyAddress}, ${data.propertyLocation}`,
    image: toImages(data.propertyImages)[0],
    price: data.propertyPrice.toLocaleString("en-US"),
    beds: data.propertyBeds,
    rooms: data.propertyRooms,
    square: data.propertySquare,
    views: data.propertyViews,
    likes: data.propertyLikes,
    // meLiked faqat GET_PROPERTY javobida bor
    liked: "meLiked" in data && (data.meLiked?.[0]?.myFavorite ?? false),
    // Reytingi 50 dan yuqori uylarga "TOP" belgisi qo'yiladi
    top: "propertyRank" in data && data.propertyRank >= 50,
    rent: data.propertyRent,
    barter: data.propertyBarter,
  };
};

// Detail sahifasi uchun: karta ma'lumoti + barcha rasmlar, sana, yil va agent
export const toDetail = (data: Property) => ({
  property: toCard(data),
  images: toImages(data.propertyImages),
  date: data.createdAt,
  year: (data.constructedAt ?? data.createdAt).slice(0, 4),
  agent: {
    name: data.memberData?.memberNick ?? "Unknown agent",
    phone: data.memberData?.memberPhone ?? "-",
    image: data.memberData?.memberImage
      ? `${API_URL}/${data.memberData.memberImage}`
      : "/img/profile/defaultUser.svg",
  },
});

// My Page hali demo ma'lumot bilan ishlaydi, shuning uchun demo id'lar ham ochiladi
export const toDemoDetail = (id: string): ReturnType<typeof toDetail> => {
  const property = findProperty(id);
  return {
    property,
    images: [property.image, ...propertyDetail.images],
    date: propertyDetail.date,
    year: String(propertyDetail.year),
    agent: { ...topAgents[0], phone: user.phone },
  };
};
