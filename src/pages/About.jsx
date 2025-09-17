import { NavLink } from "react-router-dom"

export const About = () =>{
    return(
        <main>
            {/* Hero Section */}
            <section className="about-hero">
                <div className="about-hero-content conatainer">
                    <h1> About <span className="highlight"> SubhaFlix </span> </h1> 
                    <p> Discover the world of movies, TV shows, and entertainment -- 
                        All in one place
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="about-story container grid grid-two--cols">
                <div className="about-text">
                    <h2> Our Story</h2>
                    <p>
                        SubhaFlix started with a simple idea : to create a platform where 
                        everyone can enjoy movies and shows easily. Powered by the OMDb API,
                        we bring you accurate details, ratings, and plots so you never miss 
                        your favourite entertainment.
                    </p>
                    <p>
                        Whether you're a casual viewer or a hardcore movie buff, SubhaFlix
                        is designed to deliver the best experience.
                    </p>
                    <NavLink to="/movie" className="btn">Explore Movies</NavLink>
                </div>
                <div className="about-image">
                    <img src="/images/about-movie.jpg" alt="About Movies" />
                </div>
            </section>

            {/* Highlights Section */}
            <section className="about-highlights container grid grid-three--cols">
                <div className="highlight-card">
                    <h3>🎬 Huge Collection</h3>
                    <p>Thousands of movies and shows at your fingertips.</p>
                </div>
                <div className="highlight-card">
                    <h3>⭐ Trusted Ratings</h3>
                    <p>Get IMDb ratings and reviews before watching.</p>
                </div>
                <div className="highlight-card">
                    <h3>⚡ Lightning Fast</h3>
                    <p>Simple design, quick navigation, and zero clutter.</p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="about-cta">
                <div className="container">
                    <h2>Ready to start your movie journey?</h2>
                    <NavLink to="/movie" className="btn btn-cta"> Start Exploring </NavLink>
                </div>
            </section>
        </main>
    );
};