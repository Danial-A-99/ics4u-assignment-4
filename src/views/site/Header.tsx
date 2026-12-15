import { Flex, TabNav, Text, TextField } from "@radix-ui/themes";
import { FaMagnifyingGlass } from "react-icons/fa6";

export const Header = () => {
  return (
    <Flex>
      <Text>TMDB Explorer</Text>
      <TabNav.Root>
        <TabNav.Link active href="#">
          Movie
        </TabNav.Link>
        <TabNav.Link href="#">TV</TabNav.Link>
        <TabNav.Link href="#">Trending</TabNav.Link>
        <TabNav.Link href="#">Genre</TabNav.Link>
      </TabNav.Root>
      <TextField.Root placeholder="Search...">
        <TextField.Slot>
          <FaMagnifyingGlass height="16" width="16" />
        </TextField.Slot>
      </TextField.Root>
    </Flex>
  );
};
