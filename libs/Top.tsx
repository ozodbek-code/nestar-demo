import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Logout } from "@mui/icons-material";
import { Box, Menu, MenuItem, Stack } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";

const Top = () => {
  const device = useDeviceDetect();
  const { pathname } = useRouter();
  if (device === "mobile") {
    return (
      <Stack className={"top"}>
        <Link href={"/"}>Home</Link>
        <Link href={"/property"}>Properties</Link>
        <Link href={"/agent"}>Agents</Link>
        <Link href={"/community?articleCategory=FREE"}>Community</Link>
        <Link href={"/mypage"}>My Page</Link>
        <Link href={"/cs"}>CS</Link>
      </Stack>
    );
  } else {
    return (
      <Stack className={"navbar"}>
        <Stack
          className={`navbar-main ${pathname === "/property/detail" ? "transparent" : ""}`}
        >
          <Stack className={"container"}>
            <Box component={"div"} className={"logo-box"}>
              <Link href={"/"}>
                <img src="/img/logo/logoWhite.svg" alt="" />
              </Link>
            </Box>
            <Box component={"div"} className={"router-box"}>
              <Link href={"/"}>
                <div>Home</div>
              </Link>
              <Link href={"/property"}>
                <div>Properties</div>
              </Link>
              <Link href={"/agent"}>
                <div> Agents</div>
              </Link>
              <Link href={"/community?articleCategory=FREE"}>
                <div> Community </div>
              </Link>
              <Link href={"/mypage"}>
                <div> My Page </div>
              </Link>
              <Link href={"/cs"}>
                <div> CS </div>
              </Link>
            </Box>
            <Box component={"div"} className={"user-box"}>
              <>
                <div className={"login-user"}>
                  <img src={"/img/profile/defaultUser.svg"} alt="" />
                </div>

                <Menu id="basic-menu" open={false} sx={{ mt: "5px" }}>
                  <MenuItem>
                    <Logout
                      fontSize="small"
                      style={{ color: "blue", marginRight: "10px" }}
                    />
                    Logout
                  </MenuItem>
                </Menu>
              </>
            </Box>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};
export default Top;
