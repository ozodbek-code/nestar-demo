import { Property } from "@/libs/data/homepage";
import { FALLBACK_IMAGE } from "@/libs/propertyMapper";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";

const TrendPropertyCard = ({ property }: { property: Property }) => {
  return (
    <Stack className="trend-card-box">
      <Box
        component={"div"}
        className={"card-img"}
        style={{ backgroundImage: `url(${property.image}), url(${FALLBACK_IMAGE})` }}
      >
        <div>${property.price}</div>
      </Box>
      <Box component={"div"} className={"info"}>
        <strong className={"title"}>{property.title}</strong>
        <p className={"desc"}>{property.desc}</p>
        <div className={"options"}>
          <div>
            <img src="/img/icons/bed.svg" alt="" />
            <span>{property.beds} bed</span>
          </div>
          <div>
            <img src="/img/icons/room.svg" alt="" />
            <span>{property.rooms} rooms</span>
          </div>
          <div>
            <img src="/img/icons/expand.svg" alt="" />
            <span>{property.square} m2</span>
          </div>
        </div>
        <Divider sx={{ mt: "15px", mb: "17px" }} />
        <div className={"bott"}>
          <p>
            {[property.rent && "Rent", property.barter && "Barter"]
              .filter(Boolean)
              .join(" / ") || "Sale"}
          </p>
          <div className="view-like-box">
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">{property.views}</Typography>
            <IconButton color={"default"}>
              <FavoriteIcon
                style={property.liked ? { color: "red" } : undefined}
              />
            </IconButton>
            <Typography className="view-cnt">{property.likes}</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default TrendPropertyCard;
