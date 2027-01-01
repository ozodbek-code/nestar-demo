import { trendProperties } from "@/libs/data/homepage";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import { Box, Stack } from "@mui/material";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TrendPropertyCard from "./TrendPropertyCard";

const TrendProperties = () => {
  const device = useDeviceDetect();
  if (device === "mobile") {
    return (
      <Stack className={"trend-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Trend Properties</span>
          </Stack>
          <Swiper
            key="mobile"
            className={"trend-property-swiper"}
            slidesPerView={"auto"}
            centeredSlides={true}
            spaceBetween={15}
          >
            {trendProperties.map((property) => (
              <SwiperSlide key={property.id} className={"trend-property-slide"}>
                <TrendPropertyCard property={property} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Stack>
      </Stack>
    );
  } else {
    return (
      <Stack className={"trend-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Trend Properties</span>
              <p>Trend is based on likes</p>
            </Box>
            <Box component={"div"} className={"right"}>
              <div className={"pagination-box"}>
                <WestIcon className={"swiper-trend-prev"} />
                <div className={"swiper-trend-pagination"}></div>
                <EastIcon className={"swiper-trend-next"} />
              </div>
            </Box>
          </Stack>
          <Stack className={"card-box"}>
            <Swiper
              className={"trend-property-swiper"}
              slidesPerView={"auto"}
              spaceBetween={15}
              modules={[Navigation, Pagination]}
              navigation={{
                nextEl: ".swiper-trend-next",
                prevEl: ".swiper-trend-prev",
              }}
              pagination={{ el: ".swiper-trend-pagination", clickable: true }}
            >
              {trendProperties.map((property) => (
                <SwiperSlide
                  key={property.id}
                  className={"trend-property-slide"}
                >
                  <TrendPropertyCard property={property} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default TrendProperties;
