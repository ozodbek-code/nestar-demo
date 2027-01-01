import { Stack, Typography } from "@mui/material";

const PageTitle = ({
  title,
  desc = "We are glad to see you again!",
}: {
  title: string;
  desc?: string;
}) => {
  return (
    <Stack className="main-title-box">
      <Typography className="main-title">{title}</Typography>
      <Typography className="sub-title">{desc}</Typography>
    </Stack>
  );
};

export default PageTitle;
