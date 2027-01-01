import { Agent } from "@/libs/data/homepage";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { Box, IconButton, Stack, Typography } from "@mui/material";

const AgentCard = ({ agent }: { agent: Agent }) => {
  return (
    <Stack className="agent-general-card">
      <Box
        component={"div"}
        className={"agent-img"}
        style={{
          backgroundImage: `url(${agent.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div>{agent.properties} properties</div>
      </Box>
      <Stack className={"agent-desc"}>
        <Box component={"div"} className={"agent-info"}>
          <strong>{agent.name}</strong>
          <span>Agent</span>
        </Box>
        <Box component={"div"} className={"buttons"}>
          <IconButton color={"default"}>
            <RemoveRedEyeIcon />
          </IconButton>
          <Typography className="view-cnt">{agent.views}</Typography>
          <IconButton color={"default"}>
            {agent.liked ? (
              <FavoriteIcon color={"primary"} />
            ) : (
              <FavoriteBorderIcon />
            )}
          </IconButton>
          <Typography className="view-cnt">{agent.likes}</Typography>
        </Box>
      </Stack>
    </Stack>
  );
};

export default AgentCard;
