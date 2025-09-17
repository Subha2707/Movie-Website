import { useLoaderData, useParams } from "react-router-dom"

export const MovieDetails = () =>{

    // const params = useParams();
    // console.log(params);
    const movieData = useLoaderData();
    console.log(movieData);

    const {Actors,Poster,Title,Type,Plot,BoxOffice,imdbRating}=movieData;
    return (
        <li className="hero-container hero-movie-container">
            <div className="main-container">
                <div className="poster-container">
                    <img src={Poster} className="poster" alt={Title} />
                </div>
                <div className="ticket-container">
                    <div className="ticket_content">
                        <h4 className="ticket_movie-title">{Title}</h4>
                        <p className="ticket_movie-plot">Plot :{Plot} </p>
                        <p className="ticket_imdbRating">imdbRating :{imdbRating} </p>
                        <button className="ticket_buy-btn">Watch Now</button>
                    </div>
                </div>
            </div>
        </li>
    )
}