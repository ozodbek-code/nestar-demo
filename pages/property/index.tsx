import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Filter from "@/libs/components/property/Filter";
import PropertyCard from "@/libs/components/property/PropertyCard";
import { properties } from "@/libs/data/property";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import TuneIcon from "@mui/icons-material/Tune";
import {
  Box,
  Button,
  Collapse,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import { NextPage } from "next";
import { useState } from "react";

const PropertyList: NextPage = () => {
  const device = useDeviceDetect();
  const [filterOpen, setFilterOpen] = useState(false);

  if (device === "mobile") {
    return (
      <div id="property-list-page">
        <strong className="page-title">Property Search</strong>
        <Stack className="toolbar">
          <Button
            className="filter-button"
            startIcon={<TuneIcon />}
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen(!filterOpen)}
          >
            {filterOpen ? "Hide Filter" : "Filter"}
          </Button>
          <Box component={"div"}>
            <span>Sort by</span>
            <Button endIcon={<KeyboardArrowDownRoundedIcon />}>New</Button>
          </Box>
        </Stack>
        <Collapse in={filterOpen}>
          <Filter />
        </Collapse>
        <Stack className="list-config">
          {properties.map((property) => (
            <PropertyCard property={property} key={property.id} />
          ))}
        </Stack>
        <Stack className="pagination-config">
          <Pagination page={1} count={1} shape="circular" color="primary" />
          <span>Total {properties.length} properties available</span>
        </Stack>
      </div>
    );
  } else {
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
  }
};

export default withLayoutBasic(PropertyList);
