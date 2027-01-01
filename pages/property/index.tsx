import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { Stack } from "@mui/material";
import { NextPage } from "next";

const PropertyList: NextPage = () => {
  return (
    <Stack id="property-list-page">
      <Stack className="container">
        <Stack className="property-page">Property List</Stack>
      </Stack>
    </Stack>
  );
};

export default withLayoutBasic(PropertyList);
