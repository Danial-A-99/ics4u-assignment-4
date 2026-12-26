import { ImageGrid, Loading } from "@ics4u-assignment-04/components";
import { TRENDING_MOVIE } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ImageCell, ListsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Header } from "./Header";

export const MovieView = () => {
  const { data } = useTmdb<ListsResponse>(`${TRENDING_MOVIE}/day`, { page: 1 });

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
      <Header />
      <ImageGrid columns="5" images={gridData} />
    </>
  );
};
