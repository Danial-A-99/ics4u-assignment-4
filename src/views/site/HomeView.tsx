import { Loading } from "@ics4u-assignment-04/components";
import { DISCOVER_MOVIE } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ListsResponse } from "@ics4u-assignment-04/types";
import { getBackdropUrl } from "@ics4u-assignment-04/utils";
import { Avatar, Button, Container, Flex, Heading } from "@radix-ui/themes";
import { FiFilm } from "react-icons/fi";
import { GoPeople } from "react-icons/go";
import { SlScreenDesktop } from "react-icons/sl";
import { useNavigate } from "react-router-dom";
import { Footer } from "./Footer";

export const HomeView = () => {
  const navigate = useNavigate();
  const { data } = useTmdb<ListsResponse>(`${DISCOVER_MOVIE}`, { page: 1 });

  console.log(data);
  const posterOne = data?.results[0].poster_path as string;
  const posterTwo = data?.results[1].poster_path as string;
  const posterThree = data?.results[2].poster_path as string;
  const posterFour = data?.results[3].poster_path as string;

  if (!data) {
    return <Loading />;
  }

  return (
    <Container size="4">
      <Flex align="center" direction="column" gap={"3"} height="100vh" justify={"center"}>
        <Flex direction="column" flexGrow="0" gap={"3"} justify="center">
          <Flex direction="row" gap="8" justify="center">
            <Avatar fallback={<FiFilm size={80} />} radius="full" size={"8"}></Avatar>
            <Avatar fallback={<SlScreenDesktop size={80} />} radius="full" size={"8"}></Avatar>
            <Avatar fallback={<GoPeople size={80} />} radius="full" size={"8"}></Avatar>
          </Flex>
          <Heading align="center" size="9">
            TMDB Explorer
          </Heading>
        </Flex>
        <Button onClick={() => navigate("/movie/category/now_playing")} size="2">
          Enter
        </Button>

        <Flex gap="5" justify={"center"}>
          <img src={getBackdropUrl(posterOne)} style={{ borderRadius: "var(--radius-3)", display: "block", width: "20%" }} />
          <img src={getBackdropUrl(posterTwo)} style={{ borderRadius: "var(--radius-3)", display: "block", width: "20%" }} />
          <img src={getBackdropUrl(posterThree)} style={{ borderRadius: "var(--radius-3)", display: "block", width: "20%" }} />
          <img src={getBackdropUrl(posterFour)} style={{ borderRadius: "var(--radius-3)", display: "block", width: "20%" }} />
        </Flex>

        <Footer />
      </Flex>
    </Container>
  );
};
