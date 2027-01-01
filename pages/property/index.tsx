import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Filter from "@/libs/components/property/Filter";
import PropertyCard from "@/libs/components/property/PropertyCard";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import useProperties from "@/libs/hooks/useProperties";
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

const LIMIT = 9; // bitta sahifadagi uylar soni

const PropertyList: NextPage = () => {
  const device = useDeviceDetect();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1); // tanlangan sahifa raqami

  // page o'zgarsa, useProperties yangi sahifani serverdan o'zi oladi (GET_PROPERTIES)
  const { list, total, message } = useProperties({
    page,
    limit: LIMIT,
    sort: "createdAt",
  });
  // Jami nechta sahifa borligi: masalan, 29 ta uy / 9 = 4 ta sahifa
  const pageCount = Math.max(1, Math.ceil(total / LIMIT));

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
          {list.length === 0 && <p>{message}</p>}
          {list.map((property) => (
            <PropertyCard property={property} key={property.id} />
          ))}
        </Stack>
        <Stack className="pagination-config">
          <Pagination
            page={page}
            count={pageCount}
            onChange={(_, value) => setPage(value)}
            shape="circular"
            color="primary"
          />
          <span>Total {total} properties available</span>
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
                {list.length === 0 && <p>{message}</p>}
                {list.map((property) => (
                  <PropertyCard property={property} key={property.id} />
                ))}
              </Stack>
              <Stack className="pagination-config">
                <Stack className="pagination-box">
                  <Pagination
                    page={page}
                    count={pageCount}
                    onChange={(_, value) => setPage(value)}
                    shape="circular"
                    color="primary"
                  />
                </Stack>
                <Stack className="total-result">
                  <Typography>
                    Total {total} properties available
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
