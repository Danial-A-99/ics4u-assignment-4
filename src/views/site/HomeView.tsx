import { Loading } from "@ics4u-assignment-04/components";
import { DISCOVER_MOVIE } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ListsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Avatar, Button, Container, Flex, Heading, Link, Separator, Text } from "@radix-ui/themes";
import { FaGithub } from "react-icons/fa";
import { FiFilm } from "react-icons/fi";
import { GoPeople } from "react-icons/go";
import { SlScreenDesktop } from "react-icons/sl";
import { useNavigate } from "react-router-dom";

export const HomeView = () => {
  const navigate = useNavigate();
  const { data } = useTmdb<ListsResponse>(`${DISCOVER_MOVIE}`, { page: 1 });

  console.log(data);
  const testpath = data?.results[0].backdrop_path as string;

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

        <img src={getImageUrl(testpath)} style={{ borderRadius: "var(--radius-3)", display: "block", width: "100%" }} />

        <Separator my="3" size="4" />
        <Flex direction="row" gapX="8">
          <Text size="1">Built with React, Vite, Radix UI and React Router</Text>
          <Link href="https://github.com/Danial-A-99">
            <FaGithub size={20} />
            GitHub
          </Link>
        </Flex>
      </Flex>
    </Container>
  );
};
