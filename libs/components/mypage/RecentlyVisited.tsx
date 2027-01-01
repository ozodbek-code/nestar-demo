import { recentlyVisited } from "@/libs/data/mypage";
import { Stack } from "@mui/material";
import PropertyCard from "../property/PropertyCard";
import ListTotal from "./ListTotal";
import PageTitle from "./PageTitle";

const RecentlyVisited = () => {
  return (
    <div>
      <PageTitle title="Recently Visited" />
      <Stack className="card-list-box">
        {recentlyVisited.map((property) => (
          <PropertyCard property={property} key={property.id} />
        ))}
      </Stack>
      <ListTotal
        text={`Total ${recentlyVisited.length} recently visited properties`}
      />
    </div>
  );
};

export default RecentlyVisited;
