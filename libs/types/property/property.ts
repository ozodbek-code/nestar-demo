import {
  PropertyLocation,
  PropertyStatus,
  PropertyType,
} from "@/libs/enums/property.enum";

// Foydalanuvchi shu uyga like bosganmi yoki yo'qmi
export interface MeLiked {
  memberId: string;
  likeRefId: string;
  myFavorite: boolean;
}

// GET_PROPERTY so'rovida qaytadigan bitta uy. Sanalar matn (ISO string) bo'lib keladi.
export interface Property {
  _id: string;
  propertyType: PropertyType;
  propertyStatus: PropertyStatus;
  propertyLocation: PropertyLocation;
  propertyAddress: string;
  propertyTitle: string;
  propertyPrice: number;
  propertySquare: number;
  propertyBeds: number;
  propertyRooms: number;
  propertyViews: number;
  propertyLikes: number;
  propertyImages: string[];
  propertyDesc: string | null;
  propertyBarter: boolean;
  propertyRent: boolean;
  memberId: string;
  constructedAt: string | null;
  createdAt: string;
  memberData: {
    _id: string;
    memberNick: string;
    memberPhone: string;
    memberImage: string;
  } | null;
  meLiked: MeLiked[] | null;
}

// GET_PROPERTY javobi
export interface GetPropertyData {
  getProperty: Property;
}

// GET_PROPERTY ga yuboriladigan qiymat: uyning id'si
export interface GetPropertyVariables {
  input: string;
}

// GET_PROPERTIES ro'yxatidagi uy: egasi va like ma'lumoti yo'q, reytingi bor
export interface PropertyListItem
  extends Omit<Property, "memberData" | "meLiked"> {
  propertyComments: number;
  propertyRank: number;
  soldAt: string | null;
  deletedAt: string | null;
  updatedAt: string;
}

// GET_PROPERTIES javobi
export interface GetPropertiesData {
  getProperties: {
    list: PropertyListItem[];
    metaCounter: { total: number | null }[] | null;
  };
}

// Ro'yxatni shu maydonlar bo'yicha tartiblaymiz
export type PropertySort =
  | "createdAt" // eng yangi
  | "propertyLikes" // eng ko'p like
  | "propertyViews" // eng ko'p ko'rilgan
  | "propertyRank"; // eng yuqori reyting

// GET_PROPERTIES ga yuboriladigan qiymatlar
export interface GetPropertiesVariables {
  input: {
    page: number;
    limit: number;
    sort: PropertySort;
    direction: "ASC" | "DESC"; // DESC - kattadan kichikka
    search: Record<string, never>; // filtr hali ulanmagan, shuning uchun bo'sh
  };
}
