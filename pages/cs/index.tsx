import Faq from "@/libs/components/cs/Faq";
import Notice from "@/libs/components/cs/Notice";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Box, Stack } from "@mui/material";
import { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/router";

const CS: NextPage = () => {
  const device = useDeviceDetect();
  const { query } = useRouter();
  const tab = query.tab === "faq" ? "faq" : "notice";

  if (device === "mobile") {
    return <Stack>CS Mobile</Stack>;
  } else {
    return (
      <Stack className={"cs-page"}>
        <Stack className={"container"}>
          <Box component={"div"} className={"cs-main-info"}>
            <Box component={"div"} className={"info"}>
              <span>Cs center</span>
              <p>I will answer your questions</p>
            </Box>
            <Box component={"div"} className={"btns"}>
              <Link
                href={"/cs?tab=notice"}
                scroll={false}
                className={tab === "notice" ? "active" : ""}
              >
                Notice
              </Link>
              <Link
                href={"/cs?tab=faq"}
                scroll={false}
                className={tab === "faq" ? "active" : ""}
              >
                FAQ
              </Link>
            </Box>
          </Box>
          <Box component={"div"} className={"cs-content"}>
            {tab === "notice" ? <Notice /> : <Faq />}
          </Box>
        </Stack>
      </Stack>
    );
  }
};

export default withLayoutBasic(CS);
