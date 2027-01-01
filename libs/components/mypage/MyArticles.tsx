import { myArticles } from "@/libs/data/mypage";
import { Stack } from "@mui/material";
import CommunityCard from "../common/CommunityCard";
import ListTotal from "./ListTotal";
import PageTitle from "./PageTitle";

const MyArticles = () => {
  return (
    <div>
      <PageTitle title="Articles" />
      <Stack className="card-list-box">
        {myArticles.map((article) => (
          <CommunityCard article={article} size="small" key={article.id} />
        ))}
      </Stack>
      <ListTotal text={`Total ${myArticles.length} articles available`} />
    </div>
  );
};

export default MyArticles;
