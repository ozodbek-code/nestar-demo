// Static demo data for the community page and homepage board.

export interface Article {
  id: string;
  category: string;
  title: string;
  author: string;
  image: string;
  date: string;
  views: number;
  likes: number;
  liked?: boolean;
}

export const categories = [
  { value: "FREE", label: "Free Board" },
  { value: "RECOMMEND", label: "Recommendation" },
  { value: "NEWS", label: "News" },
  { value: "HUMOR", label: "Humor" },
];

export const articles: Article[] = [
  { id: "c1", category: "NEWS", title: "Seoul Skyline", author: "Sofia", image: "/img/banner/cities/SEOUL.webp", date: "2026-12-28", views: 320, likes: 64 },
  { id: "c2", category: "NEWS", title: "Busan Towers", author: "Martin", image: "/img/banner/cities/BUSAN.webp", date: "2026-12-26", views: 298, likes: 51, liked: true },
  { id: "c3", category: "NEWS", title: "Jeju Living", author: "Yuna", image: "/img/banner/cities/JEJU.webp", date: "2026-12-23", views: 274, likes: 48 },
  { id: "c4", category: "NEWS", title: "Smart Songdo", author: "Daniel", image: "/img/banner/cities/INCHEON.webp", date: "2026-12-20", views: 251, likes: 39 },
  { id: "c5", category: "NEWS", title: "Hanok Homes", author: "Jisoo", image: "/img/banner/cities/CHONJU.webp", date: "2026-12-17", views: 230, likes: 35 },
  { id: "c6", category: "NEWS", title: "Daegu Autumn", author: "Minho", image: "/img/banner/cities/DAEGU.webp", date: "2026-12-14", views: 204, likes: 31 },
  { id: "c7", category: "FREE", title: "How I found my first apartment", author: "Aziza", image: "/img/community/communityImg.png", date: "2026-12-29", views: 187, likes: 42, liked: true },
  { id: "c8", category: "FREE", title: "Tips for decorating a small room", author: "Elena", image: "/img/property/bigImage.png", date: "2026-12-25", views: 165, likes: 37 },
  { id: "c9", category: "FREE", title: "Best neighborhoods for families", author: "Hyunwoo", image: "/img/apartmentMain.png", date: "2026-12-21", views: 149, likes: 28 },
  { id: "c10", category: "FREE", title: "My new reading corner", author: "Yuna", image: "/img/fiber/img3.jpg", date: "2026-12-18", views: 132, likes: 25 },
  { id: "c11", category: "FREE", title: "White walls or dark walls?", author: "Rustam", image: "/img/fiber/img1.jpg", date: "2026-12-12", views: 118, likes: 19 },
  { id: "c12", category: "FREE", title: "Working from home setup", author: "Minho", image: "/img/fiber/img2.jpg", date: "2026-12-09", views: 104, likes: 16, liked: true },
  { id: "c13", category: "RECOMMEND", title: "Gyeongju at night", author: "Jisoo", image: "/img/banner/cities/GYEONGJU.webp", date: "2026-12-27", views: 211, likes: 53 },
  { id: "c14", category: "RECOMMEND", title: "Weekend in Daejeon", author: "Daniel", image: "/img/banner/cities/DAEJON.webp", date: "2026-12-19", views: 176, likes: 34 },
  { id: "c15", category: "RECOMMEND", title: "A walk through Gwangju", author: "Sofia", image: "/img/banner/cities/GWANGJU.webp", date: "2026-12-11", views: 143, likes: 27 },
  { id: "c16", category: "HUMOR", title: "When the sofa is bigger than the room", author: "Martin", image: "/img/fiber/img5.jpg", date: "2026-12-24", views: 342, likes: 88 },
  { id: "c17", category: "HUMOR", title: "I bought it for the pool", author: "Elena", image: "/img/banner/types/villa.webp", date: "2026-12-16", views: 289, likes: 71, liked: true },
  { id: "c18", category: "HUMOR", title: "One chair, ten guests", author: "Rustam", image: "/img/fiber/img7.jpg", date: "2026-12-08", views: 233, likes: 59 },
];
