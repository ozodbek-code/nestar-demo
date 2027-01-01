import Footer from "@/libs/Footer";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import Top from "@/libs/Top";
import { Stack } from "@mui/material";
import Head from "next/head";
import { useRouter } from "next/router";

const headers: Record<string, { title: string; desc: string; image: string }> =
  {
    "/property": {
      title: "Property Search",
      desc: "We are glad to see you again!",
      image: "/img/banner/properties.png",
    },
    "/agent": {
      title: "Agents",
      desc: "Home / For Rent",
      image: "/img/banner/agents.webp",
    },
    "/community": {
      title: "Community",
      desc: "Home / For Rent",
      image: "/img/banner/header2.svg",
    },
    "/mypage": {
      title: "My Page",
      desc: "Home / For Rent",
      image: "/img/banner/header1.svg",
    },
    "/cs": {
      title: "CS",
      desc: "We are glad to see you again!",
      image: "/img/banner/header2.svg",
    },
  };

const withLayoutBasic = (Component: any) => {
  return (props: any) => {
    const device = useDeviceDetect();
    const { pathname } = useRouter();
    if (device === "mobile") {
      return (
        <>
          <Head>
            <title>Nestar</title>
          </Head>
          <Stack id="mobile-wrap">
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
    } else {
      const header = headers[pathname] ?? headers["/property"];

      return (
        <>
          <Head>
            <title>Nestar</title>
          </Head>
          <Stack id="pc-wrap">
            <Stack id={"top"}>
              <Top />
            </Stack>

            <Stack
              className={`header-basic`}
              style={{
                backgroundImage: `url(${header.image})`,
                backgroundSize: "cover",
                boxShadow: "inset 10px 40px 150px 40px rgb(24 22 36)",
              }}
            >
              <Stack className={"container"}>
                <strong>{header.title}</strong>
                <span>{header.desc}</span>
              </Stack>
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
    }
  };
};

export default withLayoutBasic;
