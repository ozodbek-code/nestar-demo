import { Listing, PropertyStatus } from "@/libs/data/mypage";
import DeleteIcon from "@mui/icons-material/Delete";
import ModeIcon from "@mui/icons-material/Mode";
import { IconButton, Stack, Typography } from "@mui/material";
import moment from "moment";
import Link from "next/link";

const PropertyRow = ({
  property,
  status,
}: {
  property: Listing;
  status: PropertyStatus;
}) => {
  return (
    <Stack className="property-row">
      <Stack className="listing">
        <img src={property.image} alt="" />
        <Stack className="information-box">
          <Typography className="name">{property.title}</Typography>
          <Typography className="address">{property.address}</Typography>
          <Typography className="price">
            <strong>${property.price}</strong>
            {property.rent && " / mo"}
          </Typography>
        </Stack>
      </Stack>
      <span>{moment(property.date).format("DD MMMM, YYYY")}</span>
      <span>
        <span className="status">{status}</span>
      </span>
      <span>{property.views}</span>
      <Stack className="action-box">
        <Link href={"/mypage?category=addProperty"} scroll={false}>
          <IconButton component="span" aria-label="Edit">
            <ModeIcon />
          </IconButton>
        </Link>
        <IconButton aria-label="Delete">
          <DeleteIcon />
        </IconButton>
      </Stack>
    </Stack>
  );
};

export default PropertyRow;
