import { SearchBar } from "@ics4u-assignment-04/components";
import { Flex, TabNav, Text } from "@radix-ui/themes";
import { useState } from "react";

export const Header = () => {
  const [query, setQuery] = useState(""); 

  console.log(query);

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
      <SearchBar onChange={setQuery} value={query} />
    </Flex>
  );
};
