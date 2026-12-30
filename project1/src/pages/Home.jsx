import "./Home.css"
import {Link } from "react-router-dom"
function Home() {
    return (
        <section className="home" id="home">

            <div className="home-content">

                <p className="home-subtitle">
                    WELCOME TO BREW CAFE
                </p>

                <h1>
                    The Taste of India's
                    <span> Coffee Culture.</span>
                </h1>

                <p className="home-description">
                    From traditional South Indian filter coffee
                    to your favourite modern brews, every cup
                    is made with love, warmth and authentic flavours.
                </p>

                <Link to="/menu" className="home-btn">
                    Explore Our Menu
                </Link>

            </div>
            <div className="home-image">
                <img
                    src="/coffee0.jpg"
                    alt="A cup of freshly brewed coffee"
                />
            </div>

        </section>
    )
}

export default Home
