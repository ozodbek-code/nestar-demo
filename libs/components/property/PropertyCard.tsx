import { Property } from "@/libs/data/homepage";
import { showFallbackImage } from "@/libs/propertyMapper";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import Link from "next/link";

const PropertyCard = ({ property }: { property: Property }) => {
  return (
    <Stack className="card-config">
      <Stack className="top">
        <Link href={`/property/detail?id=${property.id}`}>
          <img src={property.image} alt="" onError={showFallbackImage} />
        </Link>
        {property.top && (
          <Box component={"div"} className={"top-badge"}>
            <img src="/img/icons/electricity.svg" alt="" />
            <span>TOP</span>
          </Box>
        )}
        <Box component={"div"} className={"price-box"}>
          <Typography>${property.price}</Typography>
        </Box>
      </Stack>
      <Stack className="bottom">
        <Stack className="name-address">
          <Stack className="name">
            <Link href={`/property/detail?id=${property.id}`}>
              <Typography>{property.title}</Typography>
            </Link>
          </Stack>
          <Stack className="address">
            <Typography>{property.address}</Typography>
          </Stack>
        </Stack>
        <Stack className="options">
          <Stack className="option">
            <img src="/img/icons/bed.svg" alt="" />
            <Typography>{property.beds} bed</Typography>
          </Stack>
          <Stack className="option">
            <img src="/img/icons/room.svg" alt="" />
            <Typography>{property.rooms} room</Typography>
          </Stack>
          <Stack className="option">
            <img src="/img/icons/expand.svg" alt="" />
            <Typography>{property.square} m2</Typography>
          </Stack>
        </Stack>
        <Stack className="divider"></Stack>
        <Stack className="type-buttons">
          <Stack className="type">
            <Typography
              sx={{ fontWeight: 500, fontSize: "13px" }}
              className={property.rent ? "" : "disabled-type"}
            >
              Rent
            </Typography>
            <Typography
              sx={{ fontWeight: 500, fontSize: "13px" }}
              className={property.barter ? "" : "disabled-type"}
            >
              Barter
            </Typography>
          </Stack>
          <Stack className="buttons">
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">{property.views}</Typography>
            <IconButton color={"default"}>
              {property.liked ? (
                <FavoriteIcon color="primary" />
              ) : (
                <FavoriteBorderIcon />
              )}
            </IconButton>
            <Typography className="view-cnt">{property.likes}</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PropertyCard;
