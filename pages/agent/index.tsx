import AgentCard from "@/libs/components/common/AgentCard";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { topAgents } from "@/libs/data/homepage";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { Box, Button, Pagination, Stack } from "@mui/material";
import { NextPage } from "next";

const AgentList: NextPage = () => {
  const device = useDeviceDetect();
  if (device === "mobile") {
    return <Stack>Agents Mobile</Stack>;
  } else {
    return (
      <Stack className={"agent-list-page"}>
        <Stack className={"container"}>
          <Stack className={"filter"}>
            <Box component={"div"} className={"left"}>
              <input type="text" placeholder={"Search for an agent"} />
            </Box>
            <Box component={"div"} className={"right"}>
              <span>Sort by</span>
              <Button endIcon={<KeyboardArrowDownRoundedIcon />}>Recent</Button>
            </Box>
          </Stack>
          <Stack className={"card-wrap"}>
            {topAgents.map((agent) => (
              <AgentCard agent={agent} key={agent.id} />
            ))}
          </Stack>
          <Stack className={"pagination"}>
            <Pagination page={1} count={1} shape="circular" color="primary" />
            <span>Total {topAgents.length} agents available</span>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default withLayoutBasic(AgentList);
