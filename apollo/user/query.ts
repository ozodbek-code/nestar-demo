import { gql } from "@apollo/client";

// gql - oddiy matnni GraphQL so'roviga aylantiradi.
// Query faqat ma'lumot O'QIYDI, bazani o'zgartirmaydi.

// GET_PROPERTY - bitta uyni id'si bo'yicha oladi
// Kiritiladi: $input - uyning id'si (String)
// Qaytadi:    uy, uning egasi (memberData) va foydalanuvchi like bosganmi (meLiked)
// Ishlatiladi: pages/property/detail.tsx
export const GET_PROPERTY = gql`
  query GetProperty($input: String!) {
    getProperty(propertyId: $input) {
      _id
      propertyType
      propertyStatus
      propertyLocation
      propertyAddress
      propertyTitle
      propertyPrice
      propertySquare
      propertyBeds
      propertyRooms
      propertyViews
      propertyLikes
      propertyImages
      propertyDesc
      propertyBarter
      propertyRent
      memberId
      constructedAt
      createdAt
      memberData {
        _id
        memberNick
        memberPhone
        memberImage
      }
      meLiked {
        memberId
        likeRefId
        myFavorite
      }
    }
  }
`;

// GET_PROPERTIES - uylar ro'yxatini sahifalab oladi
// Kiritiladi: $input - page (sahifa), limit (nechta), sort (tartib), direction, search (filtr)
// Qaytadi:    list - uylar ro'yxati, metaCounter.total - jami uylar soni
// Ishlatiladi: libs/hooks/useProperties.ts va pages/index.tsx
export const GET_PROPERTIES = gql`
  query GetProperties($input: PropertiesInquiry!) {
    getProperties(input: $input) {
      list {
        _id
        propertyType
        propertyStatus
        propertyLocation
        propertyAddress
        propertyTitle
        propertyPrice
        propertySquare
        propertyBeds
        propertyRooms
        propertyViews
        propertyLikes
        propertyComments
        propertyRank
        propertyImages
        propertyDesc
        propertyBarter
        propertyRent
        memberId
        soldAt
        deletedAt
        constructedAt
        createdAt
        updatedAt
      }
      metaCounter {
        total
      }
    }
  }
`;
