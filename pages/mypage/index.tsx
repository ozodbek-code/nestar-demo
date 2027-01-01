import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import AddProperty from "@/libs/components/mypage/AddProperty";
import Follows from "@/libs/components/mypage/Follows";
import MyArticles from "@/libs/components/mypage/MyArticles";
import MyFavorites from "@/libs/components/mypage/MyFavorites";
import MyMenu from "@/libs/components/mypage/MyMenu";
import MyProfile from "@/libs/components/mypage/MyProfile";
import MyProperties from "@/libs/components/mypage/MyProperties";
import RecentlyVisited from "@/libs/components/mypage/RecentlyVisited";
import WriteArticle from "@/libs/components/mypage/WriteArticle";
import { followers, followings } from "@/libs/data/mypage";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Stack } from "@mui/material";
import { NextPage } from "next";
import { useRouter } from "next/router";
import { ReactNode } from "react";

const sections: Record<string, ReactNode> = {
  addProperty: <AddProperty />,
  myProperties: <MyProperties />,
  myFavorites: <MyFavorites />,
  recentlyVisited: <RecentlyVisited />,
  followers: <Follows title="Followers" list={followers} />,
  followings: <Follows title="Followings" list={followings} />,
  myArticles: <MyArticles />,
  writeArticle: <WriteArticle />,
  myProfile: <MyProfile />,
};

const MyPage: NextPage = () => {
  const device = useDeviceDetect();
  const { query } = useRouter();
  const category =
    Object.keys(sections).find((key) => key === query.category) ?? "myProfile";

  if (device === "mobile") {
    return <Stack>My Page Mobile</Stack>;
  } else {
    return (
      <div id="my-page">
        <Stack className="container">
          <Stack className={"back-frame"}>
            <Stack className={"left-config"}>
              <MyMenu category={category} />
            </Stack>
            <div className="main-config" key={category}>
              {sections[category]}
            </div>
          </Stack>
        </Stack>
      </div>
    );
  }
};

export default withLayoutBasic(MyPage);
