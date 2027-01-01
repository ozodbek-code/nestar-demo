import { popularProperties } from "@/libs/data/homepage";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import { Box, Stack } from "@mui/material";
import Link from "next/link";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import PopularPropertyCard from "./PopularPropertyCard";

const PopularProperties = () => {
  const device = useDeviceDetect();
  if (device === "mobile") {
    return (
      <Stack className={"popular-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Popular properties</span>
          </Stack>
          <Swiper
            key="mobile"
            className={"popular-property-swiper"}
            slidesPerView={"auto"}
            centeredSlides={true}
            spaceBetween={25}
          >
            {popularProperties.map((property) => (
              <SwiperSlide key={property.id} className={"popular-property-slide"}>
                <PopularPropertyCard property={property} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Stack>
      </Stack>
    );
  } else {
    return (
      <Stack className={"popular-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Popular properties</span>
              <p>Popularity is based on views</p>
            </Box>
            <Box component={"div"} className={"right"}>
              <div className={"more-box"}>
                <Link href={"/property"}>
                  <span>See All Categories</span>
                </Link>
                <img src="/img/icons/rightup.svg" alt="" />
              </div>
            </Box>
          </Stack>
          <Stack className={"card-box"}>
            <Swiper
              className={"popular-property-swiper"}
              slidesPerView={"auto"}
              spaceBetween={25}
              modules={[Navigation, Pagination]}
              navigation={{
                nextEl: ".swiper-popular-next",
                prevEl: ".swiper-popular-prev",
              }}
              pagination={{ el: ".swiper-popular-pagination", clickable: true }}
            >
              {popularProperties.map((property) => (
                <SwiperSlide
                  key={property.id}
                  className={"popular-property-slide"}
                >
                  <PopularPropertyCard property={property} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Stack>
          <Stack className={"pagination-box"}>
            <WestIcon className={"swiper-popular-prev"} />
            <div className={"swiper-popular-pagination"}></div>
            <EastIcon className={"swiper-popular-next"} />
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default PopularProperties;
