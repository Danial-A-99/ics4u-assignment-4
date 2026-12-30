import { ImageGrid, Loading, Pagination } from "@ics4u-assignment-04/components";
import { DISCOVER_MOVIE, DISCOVER_TV } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ImageCell, ListsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Flex, TabNav } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const GenreView = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const [genreName, setGenreName] = useState("action");
  const [genreId, setGenreId] = useState(28);
  const [typeOfMedia, setTypeOfMedia] = useState("movie");
  const [theEndpoint, setTheEndpoint] = useState(String(DISCOVER_MOVIE));
  const movieGenreOptions = ["Action", "Adventure", "Animation", "Crime", "Family", "Fantasy", "History", "Horror", "Mystery", "Sci-Fi"];
  const tvGenreOptions = ["Action", "Animation", "Comedy", "Crime", "Documentary", "Drama", "Family", "Kids", "Mystery", "Sci-Fi"];
  const [genreOptions, setGenreOptions] = useState(movieGenreOptions);
  const { data } = useTmdb<ListsResponse>(`${theEndpoint}`, { page, with_genres: genreId });
  console.log(data);

  const handleGenreChange = (newGenre: string) => {
    setGenreName(newGenre);
    if (typeOfMedia === "movie") {
      if (newGenre === "Action") {
        setGenreId(28);
      } else if (newGenre === "Adventure") {
        setGenreId(12);
      } else if (newGenre === "Animation") {
        setGenreId(16);
      } else if (newGenre === "Crime") {
        setGenreId(80);
      } else if (newGenre === "Family") {
        setGenreId(10751);
      } else if (newGenre === "Fantasy") {
        setGenreId(14);
      } else if (newGenre === "History") {
        setGenreId(36);
      } else if (newGenre === "Horror") {
        setGenreId(27);
      } else if (newGenre === "Mystery") {
        setGenreId(9648);
      } else if (newGenre === "Sci-Fi") {
        setGenreId(878);
      }
    } else {
      if (newGenre === "Action") {
        setGenreId(10759);
      } else if (newGenre === "Animation") {
        setGenreId(16);
      } else if (newGenre === "Comedy") {
        setGenreId(35);
      } else if (newGenre === "Crime") {
        setGenreId(80);
      } else if (newGenre === "Documentary") {
        setGenreId(99);
      } else if (newGenre === "Drama") {
        setGenreId(18);
      } else if (newGenre === "Family") {
        setGenreId(10751);
      } else if (newGenre === "Kids") {
        setGenreId(10762);
      } else if (newGenre === "Mystery") {
        setGenreId(9648);
      } else if (newGenre === "Sci-Fi") {
        setGenreId(10765);
      }
    }

    navigate(`/genre/${typeOfMedia}/${genreName}`);
  };

  const handleTypeOfMediaChange = (newTypeOfMedia: string) => {
    if (newTypeOfMedia === "movie" && typeOfMedia === "tv") {
      setTheEndpoint(DISCOVER_MOVIE);
      setGenreOptions(movieGenreOptions);
    } else {
      setGenreOptions(tvGenreOptions);
      setTheEndpoint(DISCOVER_TV);
    }
    setTypeOfMedia(newTypeOfMedia);
    if (newTypeOfMedia === "tv") {
      setGenreId(10759);
    } else {
      setGenreId(28);
    }
    setGenreName("Action");
    navigate(`/genre/${newTypeOfMedia}/action`);
  };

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
          <TabNav.Link active={typeOfMedia === "movie"} onClick={() => handleTypeOfMediaChange("movie")}>
            Movie
          </TabNav.Link>
          <TabNav.Link active={typeOfMedia === "tv"} onClick={() => handleTypeOfMediaChange("tv")}>
            TV
          </TabNav.Link>
        </TabNav.Root>
        <TabNav.Root>
          <TabNav.Link active={genreName === genreOptions[0]} onClick={() => handleGenreChange(genreOptions[0])}>
            {genreOptions[0]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[1]} onClick={() => handleGenreChange(genreOptions[1])}>
            {genreOptions[1]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[2]} onClick={() => handleGenreChange(genreOptions[2])}>
            {genreOptions[2]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[3]} onClick={() => handleGenreChange(genreOptions[3])}>
            {genreOptions[3]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[4]} onClick={() => handleGenreChange(genreOptions[4])}>
            {genreOptions[4]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[5]} onClick={() => handleGenreChange(genreOptions[5])}>
            {genreOptions[5]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[6]} onClick={() => handleGenreChange(genreOptions[6])}>
            {genreOptions[6]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[7]} onClick={() => handleGenreChange(genreOptions[7])}>
            {genreOptions[7]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[8]} onClick={() => handleGenreChange(genreOptions[8])}>
            {genreOptions[8]}
          </TabNav.Link>
          <TabNav.Link active={genreName === genreOptions[9]} onClick={() => handleGenreChange(genreOptions[9])}>
            {genreOptions[9]}
          </TabNav.Link>
        </TabNav.Root>
        <ImageGrid columns="5" images={gridData} />
        <Pagination maxPages={data.total_pages} onClick={handlePageChange} page={page} />
      </Flex>
      <Footer />
    </>
  );
};
