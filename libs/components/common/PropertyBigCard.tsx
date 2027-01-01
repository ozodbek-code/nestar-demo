import { Property } from "@/libs/data/homepage";
import { FALLBACK_IMAGE } from "@/libs/propertyMapper";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";
import Link from "next/link";

const PropertyBigCard = ({ property }: { property: Property }) => {
  const href = `/property/detail?id=${property.id}`;

  return (
    <Stack className="property-big-card-box">
      <Link
        href={href}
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
      </Link>
      <Box component={"div"} className={"info"}>
        <Link href={href} className={"title"}>
          {property.title}
        </Link>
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
          <div>
            {property.rent ? <p>Rent</p> : <span>Rent</span>}
            {property.barter ? <p>Barter</p> : <span>Barter</span>}
          </div>
          <div className="buttons-box">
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

export default PropertyBigCard;
