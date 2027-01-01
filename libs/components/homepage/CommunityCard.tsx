import { Article } from "@/libs/data/community";
import { Box } from "@mui/material";
import moment from "moment";
import Link from "next/link";

interface CommunityCardProps {
  vertical: boolean;
  article: Article;
  index: number;
}

const CommunityCard = ({ vertical, article, index }: CommunityCardProps) => {
  if (vertical) {
    return (
      <Link href={"/community?articleCategory=NEWS"}>
        <Box component={"div"} className={"vertical-card"}>
          <div
            className={"community-img"}
            style={{ backgroundImage: `url(${article.image})` }}
          >
            <div>{index + 1}</div>
          </div>
          <strong>{article.title}</strong>
          <span>News Board</span>
        </Box>
      </Link>
    );
  }

  return (
    <Link href={"/community?articleCategory=FREE"}>
      <Box component={"div"} className="horizontal-card">
        <img src={article.image} alt="" />
        <div>
          <strong>{article.title}</strong>
          <span>{moment(article.date).format("DD.MM.YY")}</span>
        </div>
      </Box>
    </Link>
  );
};

export default CommunityCard;
