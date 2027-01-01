// @apollo/client kutubxonasidan kerakli qismlarni import qilamiz:
// ApolloClient - GraphQL so'rovlarini yuborish uchun asosiy klient
// InMemoryCache - ma'lumotlarni xotirada (keshda) saqlash uchun
// createHttpLink - server bilan HTTP ulanishni yaratish uchun
import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";

// No Subscription required for develop process
// (Dasturlash jarayonida WebSocket / Subscription kerak emas)

// GraphQL serveri manzili (URL) bilan HTTP ulanish yaratamiz
const httpLink = createHttpLink({
  uri: "http://localhost:3007/graphql", // Server ishlab turgan manzil
});

// Yangi Apollo Client obyektini yaratamiz
const client = new ApolloClient({
  link: httpLink, // Yuqorida yaratilgan HTTP ulanish
  cache: new InMemoryCache(), // Ma'lumotlarni qayta-qayta yuklamaslik uchun kesh
});

// Klientni ilovaning boshqa qismlarida (masalan, _app.tsx) ishlatish uchun eksport qilamiz
export default client;
