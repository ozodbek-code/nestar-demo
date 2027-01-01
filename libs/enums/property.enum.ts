// enum - faqat shu ro'yxatdagi qiymatlarga ruxsat beradi. Backenddagi enumlar bilan bir xil.

// Uy turi
export enum PropertyType {
  APARTMENT = "APARTMENT",
  VILLA = "VILLA",
  HOUSE = "HOUSE",
}

// Uy holati: kutilmoqda, sotuvda, sotilgan, o'chirilgan
export enum PropertyStatus {
  HOLD = "HOLD",
  ACTIVE = "ACTIVE",
  SOLD = "SOLD",
  DELETE = "DELETE",
}

// Uy joylashgan shahar
export enum PropertyLocation {
  SEOUL = "SEOUL",
  BUSAN = "BUSAN",
  INCHEON = "INCHEON",
  DAEGU = "DAEGU",
  GYEONGJU = "GYEONGJU",
  GWANGJU = "GWANGJU",
  JEONJU = "JEONJU",
  DAEJEON = "DAEJEON",
  JEJU = "JEJU",
}
