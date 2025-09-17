import { useLoaderData } from "react-router-dom";
import { Card } from "../components/UI/Card";

export const Movie = () => {
  const moviesData = useLoaderData();
  console.log(moviesData);

  // ✅ Remove duplicate movies by imdbID
  const uniqueMovies =
    moviesData?.Search?.filter(
      (movie, index, self) =>
        index === self.findIndex((m) => m.imdbID === movie.imdbID)
    ) || [];

  return (
    <>
      <ul className="container grid grid-four--cols">
        {uniqueMovies.map((curMovie) => (
          <Card key={curMovie.imdbID} curMovie={curMovie} />
        ))}
      </ul>
    </>
  );
};
