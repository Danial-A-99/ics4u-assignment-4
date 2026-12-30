import { ImageGrid, Loading, ToggleGroup } from "@ics4u-assignment-04/components";
import { TRENDING_MOVIE, TRENDING_TV } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ImageCell, ListsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Flex, TabNav } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const TrendingView = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const interval = searchParams.get("interval") || "day";
  const [typeOfMedia, setTypeOfMedia] = useState("movie");
  const [theEndpoint, setTheEndpoint] = useState(String(TRENDING_MOVIE));
  const { data } = useTmdb<ListsResponse>(`${theEndpoint}/${interval}`, { page, timeWindow: interval });
  console.log(data);

  const handleIntervalChange = (newInterval: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("interval", newInterval);
      return next;
    });
  };

  const handleTypeOfMediaChange = (newTypeOfMedia: string) => {
    if (newTypeOfMedia === "movie" && typeOfMedia === "tv") {
      setTheEndpoint(TRENDING_MOVIE);
    } else {
      setTheEndpoint(TRENDING_TV);
    }
    setTypeOfMedia(newTypeOfMedia);
    navigate(`/trending/${newTypeOfMedia}`);
  };

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title,
  }));

  if (!data) {
    return <Loading />;
  }

  return (
    <>
      <Flex direction="column" gap={"4"}>
        <Header />
        <Flex justify={"between"}>
          <TabNav.Root>
            <TabNav.Link active={typeOfMedia === "movie"} onClick={() => handleTypeOfMediaChange("movie")}>
              Movie
            </TabNav.Link>
            <TabNav.Link active={typeOfMedia === "tv"} onClick={() => handleTypeOfMediaChange("tv")}>
              TV
            </TabNav.Link>
          </TabNav.Root>
          <ToggleGroup
            onClick={handleIntervalChange}
            options={[
              { label: "Today", value: "day" },
              { label: "Week", value: "week" },
            ]}
            value={interval}
          />
        </Flex>
        <ImageGrid columns="5" images={gridData} />
      </Flex>
      <Footer />
    </>
  );
};
