import { myProperties, PropertyStatus } from "@/libs/data/mypage";
import { Stack, Typography } from "@mui/material";
import { useState } from "react";
import ListTotal from "./ListTotal";
import PageTitle from "./PageTitle";
import PropertyRow from "./PropertyRow";

const tabs: { status: PropertyStatus; label: string }[] = [
  { status: "ACTIVE", label: "On Sale" },
  { status: "SOLD", label: "On Sold" },
];

const MyProperties = () => {
  const [status, setStatus] = useState<PropertyStatus>("ACTIVE");
  const list = myProperties[status];

  return (
    <div id="my-property-page">
      <PageTitle title="My Properties" />
      <Stack className="tab-name-box">
        {tabs.map((tab) => (
          <Typography
            key={tab.status}
            onClick={() => setStatus(tab.status)}
            className={`tab-name ${tab.status === status ? "active" : ""}`}
          >
            {tab.label}
          </Typography>
        ))}
      </Stack>
      <Stack className="list-box">
        <Stack className="listing-title-box">
          <span>Listing title</span>
          <span>Date Published</span>
          <span>Status</span>
          <span>View</span>
          <span>Action</span>
        </Stack>
        {list.map((property) => (
          <PropertyRow property={property} status={status} key={property.id} />
        ))}
        <ListTotal text={`${list.length} properties available`} />
      </Stack>
    </div>
  );
};

export default MyProperties;
