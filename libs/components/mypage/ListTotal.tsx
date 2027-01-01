import { Pagination, Stack, Typography } from "@mui/material";

const ListTotal = ({ text }: { text: string }) => {
  return (
    <Stack className="pagination-config">
      <Pagination page={1} count={1} shape="circular" color="primary" />
      <Typography className="total-result">{text}</Typography>
    </Stack>
  );
};

export default ListTotal;
