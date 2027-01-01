import { GET_PROPERTY } from "@/apollo/user/query";
import PropertyBigCard from "@/libs/components/common/PropertyBigCard";
import withLayoutFull from "@/libs/components/layout/LayoutFull";
import Gallery from "@/libs/components/property/Gallery";
import Review from "@/libs/components/property/Review";
import { propertyDetail, reviews } from "@/libs/data/property";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import useProperties from "@/libs/hooks/useProperties";
import { isMongoId, toDemoDetail, toDetail } from "@/libs/propertyMapper";
import {
  GetPropertyData,
  GetPropertyVariables,
} from "@/libs/types/property/property";
import { useQuery } from "@apollo/client";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import EastIcon from "@mui/icons-material/East";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import StarIcon from "@mui/icons-material/Star";
import WestIcon from "@mui/icons-material/West";
import { Box, Button, Pagination, Stack, Typography } from "@mui/material";
import moment from "moment";
import { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { Navigation, Pagination as SwiperPagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

const PropertyDetail: NextPage = () => {
  const device = useDeviceDetect();
  const { query, isReady } = useRouter();
  const id = String(query.id ?? ""); // URL dagi ?id=... qiymati

  // Bitta uyni id'si bo'yicha olamiz (GET_PROPERTY)
  const { data, error } = useQuery<GetPropertyData, GetPropertyVariables>(
    GET_PROPERTY,
    {
      variables: { input: id },
      skip: !isMongoId(id), // demo id bo'lsa, serverga so'rov yuborilmaydi
    },
  );

  // Pastdagi slider uchun eng yangi uylar (GET_PROPERTIES)
  const { list: latest } = useProperties({ limit: 7, sort: "createdAt" });

  // Xato bo'lsa uning matnini, ma'lumot hali kelmagan bo'lsa "Loading..." ni ko'rsatamiz
  if (error || !isReady || (isMongoId(id) && !data)) {
    return (
      <div id={"property-detail-page"}>
        <div className={"container"}>
          {error ? error.message : "Loading..."}
        </div>
      </div>
    );
  }

  // Server javobini sahifaga mos ko'rinishga o'tkazamiz
  const { property, images, date, year, agent } = data
    ? toDetail(data.getProperty)
    : toDemoDetail(id);

  // Hozir ochilgan uyni slider ro'yxatidan olib tashlaymiz
  const others = latest.filter((item) => item.id !== property.id).slice(0, 6);

  const dealTypes = [
    property.barter && "Barter",
    property.rent && "Rent",
  ].filter(Boolean);
  if (dealTypes.length === 0) dealTypes.push("Sale");

  const options = [
    { title: "Bedroom", data: property.beds, icon: <img src="/img/icons/bed.svg" alt="" /> },
    { title: "Room", data: property.rooms, icon: <img src="/img/icons/room.svg" alt="" /> },
    { title: "Year Build", data: year, icon: <CalendarTodayOutlinedIcon /> },
    { title: "Size", data: `${property.square} m2`, icon: <img src="/img/icons/expand.svg" alt="" /> },
    { title: "Property Type", data: property.type, icon: <HomeOutlinedIcon /> },
  ];

  const details = [
    [
      { title: "Price", data: `$${property.price}` },
      { title: "Property Size", data: `${property.square} m2` },
      { title: "Rooms", data: property.rooms },
      { title: "Bedrooms", data: property.beds },
    ],
    [
      { title: "Year Built", data: year },
      { title: "Property Type", data: property.type },
      { title: "Property Options", data: `For ${dealTypes.join(", ")}` },
    ],
  ];

  // Same markup for desktop and mobile, only the styles differ.
  return (
    <div id={"property-detail-page"}>
      <div className={"container"}>
        <Stack className={"property-detail-config"}>
          <Stack className={"property-info-config"}>
            <Stack className={"info"}>
              <Stack className={"left-box"}>
                <Typography className={"title-main"}>
                  {property.title}
                </Typography>
                <Stack className={"top-box"}>
                  <Typography className={"city"}>{property.address}</Typography>
                  <Stack className={"divider"}></Stack>
                  {dealTypes.map((type) => (
                    <Typography className={"buy-rent"} key={String(type)}>
                      {type}
                    </Typography>
                  ))}
                  <Stack className={"divider"}></Stack>
                  <AccessTimeIcon fontSize="small" />
                  <Typography className={"date"}>
                    {moment(date).format("DD MMMM, YYYY")}
                  </Typography>
                </Stack>
                <Stack className={"bottom-box"}>
                  <Stack className="option">
                    <img src="/img/icons/bed.svg" alt="" />
                    <Typography>{property.beds} bed</Typography>
                  </Stack>
                  <Stack className="option">
                    <img src="/img/icons/room.svg" alt="" />
                    <Typography>{property.rooms} room</Typography>
                  </Stack>
                  <Stack className="option">
                    <img src="/img/icons/expand.svg" alt="" />
                    <Typography>{property.square} m2</Typography>
                  </Stack>
                </Stack>
              </Stack>
              <Stack className={"right-box"}>
                <Stack className="buttons">
                  <Stack className="button-box">
                    <RemoveRedEyeIcon />
                    <Typography>{property.views}</Typography>
                  </Stack>
                  <Stack className="button-box">
                    {property.liked ? (
                      <FavoriteIcon color="primary" />
                    ) : (
                      <FavoriteBorderIcon />
                    )}
                    <Typography>{property.likes}</Typography>
                  </Stack>
                </Stack>
                <Typography>${property.price}</Typography>
              </Stack>
            </Stack>
            <Gallery images={images} key={property.id} />
          </Stack>
          <Stack className={"property-desc-config"}>
            <Stack className={"left-config"}>
              <Stack className={"options-config"}>
                {options.map(({ title, data, icon }) => (
                  <Stack className={"option"} key={title}>
                    <Stack className={"svg-box"}>{icon}</Stack>
                    <Stack>
                      <Typography className={"title"}>{title}</Typography>
                      <Typography className={"option-data"}>{data}</Typography>
                    </Stack>
                  </Stack>
                ))}
              </Stack>
              <Stack className={"panel prop-desc-config"}>
                <Typography className={"panel-title"}>
                  Property Description
                </Typography>
                <Typography className={"desc"}>{property.desc}</Typography>
                <Typography className={"panel-title"}>
                  Property Details
                </Typography>
                <Stack className={"details-box"}>
                  {details.map((column, index) => (
                    <Stack key={index}>
                      {column.map(({ title, data }) => (
                        <Stack className={"detail"} key={title}>
                          <strong>{title}</strong>
                          <span>{data}</span>
                        </Stack>
                      ))}
                    </Stack>
                  ))}
                </Stack>
              </Stack>
              <Stack className={"panel"}>
                <Typography className={"panel-title"}>Floor Plans</Typography>
                <Stack className={"image-box"}>
                  <img src={propertyDetail.floorPlan} alt={"Floor plan"} />
                </Stack>
              </Stack>
              <Stack className={"panel"}>
                <Typography className={"panel-title"}>Address</Typography>
                <Stack className={"map-box"}>
                  <iframe
                    title="Map"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(property.address)}&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </Stack>
              </Stack>
              <Stack className={"panel"}>
                <Stack className={"review-cnt"}>
                  <StarIcon fontSize="small" />
                  <Typography className={"panel-title"}>
                    {reviews.length} reviews
                  </Typography>
                </Stack>
                <Stack className={"review-list"}>
                  {reviews.map((review) => (
                    <Review review={review} key={review.id} />
                  ))}
                  <Pagination
                    page={1}
                    count={1}
                    shape="circular"
                    color="primary"
                  />
                </Stack>
              </Stack>
              <Stack className={"panel leave-review-config"}>
                <Typography className={"panel-title"}>
                  Leave A Review
                </Typography>
                <textarea placeholder={"Write your review"}></textarea>
                <Button className={"submit-review"} endIcon={<NorthEastIcon />}>
                  Submit Review
                </Button>
              </Stack>
            </Stack>
            <Stack className={"right-config"}>
              <Typography className={"panel-title"}>
                Get More Information
              </Typography>
              <Stack className={"image-info"}>
                <img src={agent.image} alt="" />
                <Stack className={"name-phone-listings"}>
                  <Link href={"/agent"} className={"name"}>
                    {agent.name}
                  </Link>
                  <Stack className={"phone-number"}>
                    <CallOutlinedIcon />
                    <span>{agent.phone}</span>
                  </Stack>
                  <Link href={"/property"} className={"listings"}>
                    View Listings
                  </Link>
                </Stack>
              </Stack>
              <label>
                Name
                <input type={"text"} placeholder={"Enter your name"} />
              </label>
              <label>
                Phone
                <input type={"text"} placeholder={"Enter your phone"} />
              </label>
              <label>
                Email
                <input type={"text"} placeholder={"Enter your email"} />
              </label>
              <label>
                Message
                <textarea
                  placeholder={`Hello, I am interested in ${property.title}`}
                ></textarea>
              </label>
              <Button className={"send-message"} endIcon={<NorthEastIcon />}>
                Send Message
              </Button>
            </Stack>
          </Stack>
          {others.length > 0 && (
            <Stack className={"similar-properties-config"}>
              <Stack className={"title-pagination-box"}>
                <Box component={"div"}>
                  <Typography className={"main-title"}>
                    Destination Property
                  </Typography>
                  <Typography className={"sub-title"}>
                    Other properties you may like
                  </Typography>
                </Box>
                <Stack className={"pagination-box"}>
                  <WestIcon className={"swiper-similar-prev"} />
                  <div className={"swiper-similar-pagination"}></div>
                  <EastIcon className={"swiper-similar-next"} />
                </Stack>
              </Stack>
              <Swiper
                key={device}
                className={"similar-homes-swiper"}
                slidesPerView={"auto"}
                spaceBetween={35}
                modules={[Navigation, SwiperPagination]}
                navigation={{
                  nextEl: ".swiper-similar-next",
                  prevEl: ".swiper-similar-prev",
                }}
                pagination={{
                  el: ".swiper-similar-pagination",
                  clickable: true,
                }}
              >
                {others.map((item) => (
                  <SwiperSlide className={"similar-homes-slide"} key={item.id}>
                    <PropertyBigCard property={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Stack>
          )}
        </Stack>
      </div>
    </div>
  );
};

export default withLayoutFull(PropertyDetail);
