import { myFavorites } from "@/libs/data/mypage";
import { Stack } from "@mui/material";
import PropertyCard from "../property/PropertyCard";
import ListTotal from "./ListTotal";
import PageTitle from "./PageTitle";

const MyFavorites = () => {
  return (
    <div>
      <PageTitle title="My Favorites" />
      <Stack className="card-list-box">
        {myFavorites.map((property) => (
          <PropertyCard property={property} key={property.id} />
        ))}
      </Stack>
      <ListTotal text={`Total ${myFavorites.length} favorite properties`} />
    </div>
  );
};

export default MyFavorites;
