import Footer from "@/libs/Footer";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import Top from "@/libs/Top";
import { Stack } from "@mui/material";
import Head from "next/head";
//@ts-ignore
import "swiper/css";
//@ts-ignore
import "swiper/css/pagination";

const withLayoutFull = (Component: any) => {
  return (props: any) => {
    const device = useDeviceDetect();

    return (
      <>
        <Head>
          <title>Nestar</title>
        </Head>
        <Stack id={device === "mobile" ? "mobile-wrap" : "pc-wrap"}>
          <Stack id={"top"}>
            <Top />
          </Stack>

          <Stack id={"main"}>
            <Component {...props} />
          </Stack>

          <Stack id={"footer"}>
            <Footer />
          </Stack>
        </Stack>
      </>
    );
  };
};

export default withLayoutFull;
