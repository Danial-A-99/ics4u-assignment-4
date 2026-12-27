import { ImageGrid, Loading, Pagination } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ImageCell, ListsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Flex, TabNav } from "@radix-ui/themes";
import { useSearchParams } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const MovieView = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const { data } = useTmdb<ListsResponse>(`${MOVIE_ENDPOINT}/now_playing`, { page });

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(newPage));
      return next;
    });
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
          <TabNav.Link active href="#">
            Now Playing
          </TabNav.Link>
          <TabNav.Link href="#">Popular</TabNav.Link>
          <TabNav.Link href="#">Top Rated</TabNav.Link>
          <TabNav.Link href="#">Upcoming</TabNav.Link>
        </TabNav.Root>
        <ImageGrid columns="5" images={gridData} />
        <Pagination maxPages={data.total_pages} onClick={handlePageChange} page={page} />
      </Flex>
      <Footer />
    </>
  );
};
