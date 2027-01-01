import { Article } from "@/libs/data/community";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { IconButton, Stack, Typography } from "@mui/material";
import moment from "moment";

const CommunityCard = ({
  article,
  size = "normal",
}: {
  article: Article;
  size?: "normal" | "small";
}) => {
  return (
    <Stack
      sx={{ width: size === "small" ? "285px" : "317px" }}
      className="community-general-card-config"
    >
      <Stack className="image-box">
        <img src={article.image} alt="" className="card-img" />
      </Stack>
      <Stack className="desc-box" sx={{ marginTop: "-20px" }}>
        <Stack>
          <Typography className="desc">{article.author}</Typography>
          <Typography className="title">{article.title}</Typography>
        </Stack>
        <Stack className={"buttons"}>
          <IconButton color={"default"}>
            <RemoveRedEyeIcon />
          </IconButton>
          <Typography className="view-cnt">{article.views}</Typography>
          <IconButton color={"default"}>
            {article.liked ? (
              <FavoriteIcon color={"primary"} />
            ) : (
              <FavoriteBorderIcon />
            )}
          </IconButton>
          <Typography className="view-cnt">{article.likes}</Typography>
        </Stack>
      </Stack>
      <Stack className="date-box">
        <span className="month">{moment(article.date).format("MMMM")}</span>
        <Typography className="day">
          {moment(article.date).format("DD")}
        </Typography>
      </Stack>
    </Stack>
  );
};

export default CommunityCard;
