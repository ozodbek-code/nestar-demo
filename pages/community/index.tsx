import CommunityCard from "@/libs/components/common/CommunityCard";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { articles, categories } from "@/libs/data/community";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Button, Pagination, Stack, Typography } from "@mui/material";
import { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/router";

const Community: NextPage = () => {
  const device = useDeviceDetect();
  const { query } = useRouter();
  const category =
    categories.find(({ value }) => value === query.articleCategory)?.value ??
    "FREE";
  const list = articles.filter((article) => article.category === category);

  if (device === "mobile") {
    return <Stack>Community Mobile</Stack>;
  } else {
    return (
      <div id="community-list-page">
        <Stack className="container">
          <Stack className="main-box">
            <Stack className="left-config">
              <Stack className={"image-info"}>
                <img src={"/img/logo/logoText.svg"} alt="" />
                <Stack className={"community-name"}>
                  <Typography className={"name"}>Nestar Community</Typography>
                </Stack>
              </Stack>
              <Stack>
                {categories.map(({ value, label }) => (
                  <Link
                    key={value}
                    href={`/community?articleCategory=${value}`}
                    scroll={false}
                    className={`tab-button ${value === category ? "active" : ""}`}
                  >
                    {label}
                  </Link>
                ))}
              </Stack>
            </Stack>
            <Stack className="right-config">
              <Stack className="panel-config">
                <Stack className="title-box">
                  <Stack className="left">
                    <Typography className="title">{category} BOARD</Typography>
                    <Typography className="sub-title">
                      Express your opinions freely here without content
                      restrictions
                    </Typography>
                  </Stack>
                  <Button
                    component={Link}
                    className="right"
                    href={"/mypage?category=writeArticle"}
                  >
                    Write
                  </Button>
                </Stack>
                <Stack className="list-box">
                  {list.map((article) => (
                    <CommunityCard article={article} key={article.id} />
                  ))}
                </Stack>
              </Stack>
            </Stack>
          </Stack>
          <Stack className="pagination-config">
            <Stack className="pagination-box">
              <Pagination page={1} count={1} shape="circular" color="primary" />
            </Stack>
            <Stack className="total-result">
              <Typography>Total {list.length} articles available</Typography>
            </Stack>
          </Stack>
        </Stack>
      </div>
    );
  }
};

export default withLayoutBasic(Community);
