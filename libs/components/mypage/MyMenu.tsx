import { menu, user } from "@/libs/data/mypage";
import { Box, Stack, Typography } from "@mui/material";
import Link from "next/link";

const MyMenu = ({ category }: { category: string }) => {
  return (
    <Stack width={"100%"} padding={"30px 17px"}>
      <Stack className={"profile"}>
        <img className={"profile-img"} src={user.image} alt="" />
        <Stack className={"user-info"}>
          <Typography className={"user-name"}>{user.name}</Typography>
          <Box component={"div"} className={"user-phone"}>
            <img src={"/img/icons/call.svg"} alt="" />
            <span>{user.phone}</span>
          </Box>
          <Typography className={"user-type"}>{user.type}</Typography>
        </Stack>
      </Stack>
      <Stack className={"sections"}>
        {menu.map((section) => (
          <Stack className={"section"} key={section.title}>
            <Typography className="title">{section.title}</Typography>
            {section.items.map((item) => (
              <Link
                key={item.category}
                href={`/mypage?category=${item.category}`}
                scroll={false}
                className={`menu-item ${item.category === category ? "focus" : ""}`}
              >
                <img src={item.icon} alt="" />
                <span>{item.label}</span>
              </Link>
            ))}
          </Stack>
        ))}
        <div className={"menu-item logout"}>
          <img src={"/img/icons/logout.svg"} alt="" />
          <span>Logout</span>
        </div>
      </Stack>
    </Stack>
  );
};

export default MyMenu;
