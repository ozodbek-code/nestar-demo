import { Follow } from "@/libs/data/mypage";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { Button, Stack } from "@mui/material";
import ListTotal from "./ListTotal";
import PageTitle from "./PageTitle";

const Follows = ({ title, list }: { title: string; list: Follow[] }) => {
  return (
    <div id="follows-page">
      <PageTitle title={title} />
      <Stack className="listing-title-box">
        <span>Name</span>
        <span>Details</span>
        <span>Subscription</span>
      </Stack>
      {list.map((person) => (
        <Stack className="follows-row" key={person.id}>
          <Stack className="person">
            <img src={person.image} alt="" />
            <strong>{person.name}</strong>
          </Stack>
          <Stack className="details-box">
            <span>Followers ({person.followers})</span>
            <span>Followings ({person.followings})</span>
            <span>
              {person.liked ? (
                <FavoriteIcon color="primary" />
              ) : (
                <FavoriteBorderIcon />
              )}
              ({person.likes})
            </span>
          </Stack>
          <Stack className="follow-action">
            {person.following && <em>Following</em>}
            <Button className={person.following ? "unfollow" : "follow"}>
              {person.following ? "Unfollow" : "Follow"}
            </Button>
          </Stack>
        </Stack>
      ))}
      <ListTotal text={`${list.length} ${title.toLowerCase()}`} />
    </div>
  );
};

export default Follows;
