import { SearchBar } from "@ics4u-assignment-04/components";
import { Flex, SegmentedControl, Separator, TabNav, Text } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  //console.log(query);

  return (
    <>
      <Flex justify={"between"}>
        <Flex gap={"5"}>
          <Text size="6" weight={"bold"}>
            TMDB Explorer
          </Text>
          <TabNav.Root>
            <TabNav.Link onClick={() => navigate("/movie/category/now_playing")}>Movie</TabNav.Link>
            <TabNav.Link onClick={() => navigate("/tv/category/airing_today")}>TV</TabNav.Link>
            <TabNav.Link onClick={() => navigate("/trending/movie")}>Trending</TabNav.Link>
            <TabNav.Link onClick={() => navigate("/genre/movie/action")}>Genre</TabNav.Link>
          </TabNav.Root>
        </Flex>
        <Flex gap={"5"}>
          <SearchBar onChange={setQuery} value={query} />
          <SegmentedControl.Root defaultValue="inbox">
            <SegmentedControl.Item value="inbox">Movie</SegmentedControl.Item>
            <SegmentedControl.Item value="drafts">TV</SegmentedControl.Item>
            <SegmentedControl.Item value="sent">Person</SegmentedControl.Item>
          </SegmentedControl.Root>
        </Flex>
      </Flex>
      <Separator my="3" size="4" />
    </>
  );
};
