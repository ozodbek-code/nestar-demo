import { topAgents } from "@/libs/data/homepage";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { Box, Stack } from "@mui/material";
import Link from "next/link";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopAgentCard from "./TopAgentCard";

const TopAgents = () => {
  const device = useDeviceDetect();
  if (device === "mobile") {
    return (
      <Stack className={"top-agents"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Top Agents</span>
          </Stack>
          <Swiper
            key="mobile"
            className={"top-agents-swiper"}
            slidesPerView={"auto"}
            centeredSlides={true}
            spaceBetween={29}
          >
            {topAgents.map((agent) => (
              <SwiperSlide key={agent.id} className={"top-agents-slide"}>
                <TopAgentCard agent={agent} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Stack>
      </Stack>
    );
  } else {
    return (
      <Stack className={"top-agents"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Top Agents</span>
              <p>Our Top Agents always ready to serve you</p>
            </Box>
            <Box component={"div"} className={"right"}>
              <div className={"more-box"}>
                <Link href={"/agent"}>
                  <span>See All Agents</span>
                </Link>
                <img src="/img/icons/rightup.svg" alt="" />
              </div>
            </Box>
          </Stack>
          <Stack className={"wrapper"}>
            <Box component={"div"} className={"switch-btn swiper-agents-prev"}>
              <ArrowBackIosNewIcon />
            </Box>
            <Box component={"div"} className={"card-wrapper"}>
              <Swiper
                className={"top-agents-swiper"}
                slidesPerView={"auto"}
                spaceBetween={29}
                modules={[Navigation]}
                navigation={{
                  nextEl: ".swiper-agents-next",
                  prevEl: ".swiper-agents-prev",
                }}
              >
                {topAgents.map((agent) => (
                  <SwiperSlide className={"top-agents-slide"} key={agent.id}>
                    <TopAgentCard agent={agent} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>
            <Box component={"div"} className={"switch-btn swiper-agents-next"}>
              <ArrowBackIosNewIcon />
            </Box>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default TopAgents;
