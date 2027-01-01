import { articles } from "@/libs/data/community";
import { Stack, Typography } from "@mui/material";
import Link from "next/link";
import CommunityCard from "./CommunityCard";

const newsArticles = articles
  .filter((article) => article.category === "NEWS")
  .slice(0, 6);
const freeArticles = articles
  .filter((article) => article.category === "FREE")
  .slice(0, 3);

const CommunityBoards = () => {
  return (
    <Stack className={"community-board"}>
      <Stack className={"container"}>
        <Stack>
          <Typography variant={"h1"}>COMMUNITY BOARD HIGHLIGHTS</Typography>
        </Stack>
        <Stack className="community-main">
          <Stack className={"community-left"}>
            <Stack className={"content-top"}>
              <Link href={"/community?articleCategory=NEWS"}>
                <span>News</span>
              </Link>
              <img src="/img/icons/arrowBig.svg" alt="" />
            </Stack>
            <Stack className={"card-wrap"}>
              {newsArticles.map((article, index) => (
                <CommunityCard
                  vertical={true}
                  article={article}
                  index={index}
                  key={article.id}
                />
              ))}
            </Stack>
          </Stack>
          <Stack className={"community-right"}>
            <Stack className={"content-top"}>
              <Link href={"/community?articleCategory=FREE"}>
                <span>Free</span>
              </Link>
              <img src="/img/icons/arrowBig.svg" alt="" />
            </Stack>
            <Stack className={"card-wrap vertical"}>
              {freeArticles.map((article, index) => (
                <CommunityCard
                  vertical={false}
                  article={article}
                  index={index}
                  key={article.id}
                />
              ))}
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default CommunityBoards;
