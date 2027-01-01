import { GET_PROPERTIES } from "@/apollo/user/query";
import Advertisement from "@/libs/components/homepage/Advertisement";
import CommunityBoards from "@/libs/components/homepage/CommunityBoards";
import Events from "@/libs/components/homepage/Events";
import PopularProperties from "@/libs/components/homepage/PopularProperties";
import TopAgents from "@/libs/components/homepage/TopAgents";
import TopProperties from "@/libs/components/homepage/TopProperties";
import TrendProperties from "@/libs/components/homepage/TrendProperties";
import withLayoutMain from "@/libs/components/layout/LayoutHome";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { useQuery } from "@apollo/client";
import { Stack } from "@mui/material";
import { NextPage } from "next";

const Home: NextPage = () => {
  const device = useDeviceDetect();
  // useQuery - sahifa ochilganda so'rovni o'zi yuboradi va natijani qaytaradi.
  // Bu so'rov oxirgi 5 ta uyni konsolga chiqaradi; bo'limlar esa useProperties hookidan foydalanadi.
  const {
    loading: getPropertiesLoading, // so'rov hali ketyaptimi (true / false)
    data: getPropertiesData, // serverdan kelgan javob
    error: getPropertiesError, // xato bo'lsa, shu yerda turadi
    refetch: getPropertiesRefetch, // so'rovni qayta yuborish funksiyasi
  } = useQuery(GET_PROPERTIES, {
    fetchPolicy: "network-only", // keshdan emas, har doim serverdan oladi
    variables: {
      input: {
        page: 1, // birinchi sahifa
        limit: 5, // 5 ta uy
        sort: "createdAt", // yaratilgan sanasi bo'yicha
        direction: "DESC", // avval eng yangisi
        search: {}, // filtr yo'q, hammasi
      },
    },
  });
  console.log("getPropertiesData =>", getPropertiesData);
  if (device === "mobile") {
    return (
      <Stack className={"home-page"}>
        <TrendProperties />
        <PopularProperties />
        <Advertisement />
        <TopProperties />
        <TopAgents />
      </Stack>
    );
  } else {
    return (
      <Stack className={"home-page"}>
        <TrendProperties />
        <PopularProperties />
        <Advertisement />
        <TopProperties />
        <TopAgents />
        <Events />
        <CommunityBoards />
      </Stack>
    );
  }
};

export default withLayoutMain(Home);
