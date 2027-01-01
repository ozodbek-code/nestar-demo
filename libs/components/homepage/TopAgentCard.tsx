import { Agent } from "@/libs/data/homepage";
import { Stack } from "@mui/material";

const TopAgentCard = ({ agent }: { agent: Agent }) => {
  return (
    <Stack className="top-agent-card">
      <img src={agent.image} alt="" />
      <strong>{agent.name}</strong>
      <span>{agent.type}</span>
    </Stack>
  );
};

export default TopAgentCard;
