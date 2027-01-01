import { EventData, events } from "@/libs/data/homepage";
import { Box, Stack } from "@mui/material";

const EventCard = ({ event }: { event: EventData }) => {
  return (
    <Stack
      className="event-card"
      style={{
        backgroundImage: `url(${event.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Box component={"div"} className={"info"}>
        <strong>{event.city}</strong>
        <span>{event.title}</span>
      </Box>
      <Box component={"div"} className={"more"}>
        <span>{event.description}</span>
      </Box>
    </Stack>
  );
};

const Events = () => {
  return (
    <Stack className={"events"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span className={"white"}>Events</span>
            <p className={"white"}>Events waiting your attention!</p>
          </Box>
        </Stack>
        <Stack className={"card-wrapper"}>
          {events.map((event) => (
            <EventCard event={event} key={event.title} />
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Events;
