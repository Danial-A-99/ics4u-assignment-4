import { Button, Container, Flex, Heading, Separator, Text } from "@radix-ui/themes";
import { FaGithub } from "react-icons/fa";
import { FiFilm } from "react-icons/fi";
import { GoPeople } from "react-icons/go";
import { SlScreenDesktop } from "react-icons/sl";
//import { Route, Routes } from "react-router";

export const HomeView = () => {
  return (
    <Container size="4">
      <Flex align="center" direction="column" height="100vh" justify={"center"}>
        <Flex direction="column" flexGrow="0" justify="center">
          <Flex direction="row" gap="8" justify="center">
            <FiFilm radius="full" size={100} />
            <SlScreenDesktop radius="full" size={100} />
            <GoPeople radius="full" size={100} />
          </Flex>
          <Heading align="center" size="9">
            TMDB Explorer
          </Heading>
        </Flex>

        <Button size="2">Enter</Button>
        <Separator my="3" size="4" />
        <Flex direction="row" gapX="8">
          <Text size="1">Built with React, Vite, Radix UI and React Router</Text>
          <FaGithub size={20} />
        </Flex>
      </Flex>
    </Container>
  );
};
