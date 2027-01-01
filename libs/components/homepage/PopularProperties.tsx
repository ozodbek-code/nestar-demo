import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import useProperties from "@/libs/hooks/useProperties";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import { Box, Stack } from "@mui/material";
import Link from "next/link";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import PopularPropertyCard from "./PopularPropertyCard";

const PopularProperties = () => {
  const device = useDeviceDetect();
  // Eng ko'p ko'rilgan 7 ta uy (GET_PROPERTIES)
  const { list, message } = useProperties({
    limit: 7,
    sort: "propertyViews",
  });
  if (device === "mobile") {
    return (
      <Stack className={"popular-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Popular properties</span>
          </Stack>
          {list.length === 0 ? (
            <p>{message}</p>
          ) : (
            <Swiper
              key="mobile"
              className={"popular-property-swiper"}
              slidesPerView={"auto"}
              centeredSlides={true}
              spaceBetween={25}
            >
              {list.map((property) => (
                <SwiperSlide key={property.id} className={"popular-property-slide"}>
                  <PopularPropertyCard property={property} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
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
            {list.length === 0 ? (
              <p>{message}</p>
            ) : (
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
                {list.map((property) => (
                  <SwiperSlide
                    key={property.id}
                    className={"popular-property-slide"}
                  >
                    <PopularPropertyCard property={property} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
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
