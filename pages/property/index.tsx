import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Filter from "@/libs/components/property/Filter";
import PropertyCard from "@/libs/components/property/PropertyCard";
import { properties } from "@/libs/data/property";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { Box, Button, Pagination, Stack, Typography } from "@mui/material";
import { NextPage } from "next";

const PropertyList: NextPage = () => {
  return (
    <div id="property-list-page">
      <Stack className="container">
        <Box component={"div"} className={"right"}>
          <span>Sort by</span>
          <Button endIcon={<KeyboardArrowDownRoundedIcon />}>New</Button>
        </Box>
        <Stack className={"property-page"}>
          <Stack className={"filter-config"}>
            <Filter />
          </Stack>
          <Stack className="main-config" mb={"76px"}>
            <Stack className={"list-config"}>
              {properties.map((property) => (
                <PropertyCard property={property} key={property.id} />
              ))}
            </Stack>
            <Stack className="pagination-config">
              <Stack className="pagination-box">
                <Pagination
                  page={1}
                  count={1}
                  shape="circular"
                  color="primary"
                />
              </Stack>
              <Stack className="total-result">
                <Typography>
                  Total {properties.length} properties available
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </div>
  );
};

export default withLayoutBasic(PropertyList);
