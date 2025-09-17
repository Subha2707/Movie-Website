import { NavLink } from "react-router-dom";

export const Card = ({ curMovie }) => {
  const { Poster, imdbID, Title } = curMovie;

  return (
    <li className="hero-container">
      <div className="main-container">
        <div className="poster-container">
          <img
            src={Poster !== "N/A" ? Poster : "/fallback.jpg"} // fallback image
            alt={Title}
            className="poster"
          />
        </div>
        <div className="ticket-container">
          <div className="ticket-content">
            <NavLink to={`/movie/${imdbID}`}>
              <button className="ticket_buy-btn">Watch Now</button>
            </NavLink>
          </div>
        </div>
      </div>
    </li>
  );
};
