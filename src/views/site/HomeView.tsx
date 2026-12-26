import { Loading } from "@ics4u-assignment-04/components";
import { DISCOVER_MOVIE } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ListsResponse } from "@ics4u-assignment-04/types";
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
  const testpath = data?.results[0].poster_path as string;

  if (!data) {
    return <Loading />;
  }

  return (
    <Container size="4">
      <Flex align="center" direction="column" height="100vh" justify={"center"}>
        <Flex direction="column" flexGrow="0" justify="center">
          <Flex direction="row" gap="8" justify="center">
            <Avatar fallback={<FiFilm size={80} />} radius="full" size={"8"}></Avatar>
            <Avatar fallback={<SlScreenDesktop size={80} />} radius="full" size={"8"}></Avatar>
            <Avatar fallback={<GoPeople size={80} />} radius="full" size={"8"}></Avatar>
          </Flex>
          <Heading align="center" size="9">
            TMDB Explorer
          </Heading>
        </Flex>
        <Button onClick={() => navigate("/cool")} size="2">
          Enter
        </Button>

        <Footer />
      </Flex>
    </Container>
  );
};
