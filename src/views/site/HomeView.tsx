import { Button, Container, Flex, Heading, IconButton, Separator } from "@radix-ui/themes";
import { FiFilm } from "react-icons/fi";
import { GoPeople } from "react-icons/go";
import { SlScreenDesktop } from "react-icons/sl";

export const HomeView = () => {
  return (
    <Container size="4">
      <Flex align="center" direction="column" height="100vh">
        <Flex direction="column" flexGrow="1" justify="center">
          <Flex direction="row" justify="center">
            <IconButton radius="full" size="4" variant="outline">
              <FiFilm />
            </IconButton>
            <IconButton radius="full" size="4" variant="outline">
              <SlScreenDesktop />
            </IconButton>
            <IconButton radius="full" size="4" variant="outline">
              <GoPeople />
            </IconButton>
          </Flex>

          <Heading align="center" size="9">
            TMDB Explorer
          </Heading>
          <Button>Enter</Button>
          <Separator my="3" size="4" />
        </Flex>
      </Flex>
    </Container>
  );
};
