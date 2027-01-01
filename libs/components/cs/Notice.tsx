import { notices } from "@/libs/data/cs";
import { Box, Stack } from "@mui/material";

const Notice = () => {
  return (
    <Stack className={"notice-content"}>
      <span className={"title"}>Notice</span>
      <Stack className={"main"}>
        <Box component={"div"} className={"top"}>
          <span>number</span>
          <span>title</span>
          <span>date</span>
        </Box>
        <Stack className={"bottom"}>
          {notices.map((notice) => (
            <div
              className={`notice-card ${notice.event ? "event" : ""}`}
              key={notice.no}
            >
              {notice.event ? (
                <div>event</div>
              ) : (
                <span className={"notice-number"}>{notice.no}</span>
              )}
              <span className={"notice-title"}>{notice.title}</span>
              <span className={"notice-date"}>{notice.date}</span>
            </div>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Notice;
