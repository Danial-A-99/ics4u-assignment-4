import { MainLayout } from "@ics4u-assignment-04/layouts";
import { ErrorView, GenreView, HomeView, MoviesView, TelevisionView, TrendingView } from "@ics4u-assignment-04/views";
import { Route, Routes } from "react-router-dom";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MoviesView />} path="/movie/category/:category" />
      <Route element={<TelevisionView />} path="/tv/category/:category" />
      <Route element={<TrendingView />} path="/trending/:typeOfMedia" />
      <Route element={<GenreView />} path="/genre/:typeOfMedia/:genre" />
      <Route element={<MainLayout />}></Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
