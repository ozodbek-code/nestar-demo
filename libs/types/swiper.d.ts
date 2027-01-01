// Swiper 8 does not expose its types to moduleResolution "bundler".
// Delete this file after upgrading to Swiper 9 or later.
declare module "swiper" {
  import type { SwiperModule } from "swiper/types";

  export const Navigation: SwiperModule;
  export const Pagination: SwiperModule;
}
