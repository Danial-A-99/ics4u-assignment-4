import { ImageGrid, Loading, Pagination } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ImageCell, ListsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Flex, TabNav } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const MovieView = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const [category, setCategory] = useState("now_playing");
  const { data } = useTmdb<ListsResponse>(`${MOVIE_ENDPOINT}/${category}`, { page });
  console.log(data);

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(newPage));
      return next;
    });
  };

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    navigate(`/movie/category/${newCategory}`);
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
        <TabNav.Root>
          <TabNav.Link active={category === "now_playing"} href="#" onClick={() => handleCategoryChange("now_playing")}>
            Now Playing
          </TabNav.Link>
          <TabNav.Link active={category === "popular"} href="#" onClick={() => handleCategoryChange("popular")}>
            Popular
          </TabNav.Link>
          <TabNav.Link active={category === "top_rated"} href="#" onClick={() => handleCategoryChange("top_rated")}>
            Top Rated
          </TabNav.Link>
          <TabNav.Link active={category === "upcoming"} href="#" onClick={() => handleCategoryChange("upcoming")}>
            Upcoming
          </TabNav.Link>
        </TabNav.Root>
        <ImageGrid columns="5" images={gridData} />
        <Pagination maxPages={data.total_pages} onClick={handlePageChange} page={page} />
      </Flex>
      <Footer />
    </>
  );
};
