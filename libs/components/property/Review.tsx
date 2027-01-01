import { ReviewData } from "@/libs/data/property";
import { Stack, Typography } from "@mui/material";
import moment from "moment";

const Review = ({ review }: { review: ReviewData }) => {
  return (
    <Stack className={"review-config"}>
      <Stack className={"img-name-box"}>
        <img src={review.image} alt="" className={"img-box"} />
        <Stack>
          <Typography className={"name"}>{review.name}</Typography>
          <Typography className={"date"}>
            {moment(review.date).format("DD MMMM, YYYY")}
          </Typography>
        </Stack>
      </Stack>
      <Typography className={"description"}>{review.content}</Typography>
    </Stack>
  );
};

export default Review;
