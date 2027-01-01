import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import useProperties from "@/libs/hooks/useProperties";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import { Box, Stack } from "@mui/material";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopPropertyCard from "./TopPropertyCard";

const TopProperties = () => {
  const device = useDeviceDetect();
  // Reytingi eng yuqori 8 ta uy (GET_PROPERTIES)
  const { list, message } = useProperties({
    limit: 8,
    sort: "propertyRank",
  });
  if (device === "mobile") {
    return (
      <Stack className={"top-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Top properties</span>
          </Stack>
          {list.length === 0 ? (
            <p>{message}</p>
          ) : (
            <Swiper
              key="mobile"
              className={"top-property-swiper"}
              slidesPerView={"auto"}
              centeredSlides={true}
              spaceBetween={15}
            >
              {list.map((property) => (
                <SwiperSlide key={property.id} className={"top-property-slide"}>
                  <TopPropertyCard property={property} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </Stack>
      </Stack>
    );
  } else {
    return (
      <Stack className={"top-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Top properties</span>
              <p>Check out our Top Properties</p>
            </Box>
            <Box component={"div"} className={"right"}>
              <div className={"pagination-box"}>
                <WestIcon className={"swiper-top-prev"} />
                <div className={"swiper-top-pagination"}></div>
                <EastIcon className={"swiper-top-next"} />
              </div>
            </Box>
          </Stack>
          <Stack className={"card-box"}>
            {list.length === 0 ? (
              <p>{message}</p>
            ) : (
              <Swiper
                className={"top-property-swiper"}
                slidesPerView={"auto"}
                spaceBetween={15}
                modules={[Navigation, Pagination]}
                navigation={{
                  nextEl: ".swiper-top-next",
                  prevEl: ".swiper-top-prev",
                }}
                pagination={{ el: ".swiper-top-pagination", clickable: true }}
              >
                {list.map((property) => (
                  <SwiperSlide
                    key={property.id}
                    className={"top-property-slide"}
                  >
                    <TopPropertyCard property={property} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default TopProperties;
