import { Property } from "@/libs/data/homepage";
import { FALLBACK_IMAGE } from "@/libs/propertyMapper";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";

const PopularPropertyCard = ({ property }: { property: Property }) => {
  return (
    <Stack className="popular-card-box">
      <Box
        component={"div"}
        className={"card-img"}
        style={{ backgroundImage: `url(${property.image}), url(${FALLBACK_IMAGE})` }}
      >
        {property.top && (
          <div className={"status"}>
            <img src="/img/icons/electricity.svg" alt="" />
            <span>top</span>
          </div>
        )}
        <div className={"price"}>${property.price}</div>
      </Box>
      <Box component={"div"} className={"info"}>
        <strong className={"title"}>{property.title}</strong>
        <p className={"desc"}>{property.address}</p>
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
          <p>{property.rent ? "rent" : "sale"}</p>
          <div className="view-like-box">
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">{property.views}</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default PopularPropertyCard;
