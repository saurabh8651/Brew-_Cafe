import "./Footer.css"
function Footer() {
    return (
        <footer className="footer">
            <h2>Brew Café<span>.</span></h2>

            <p>
                A Cup of Tradition, A Taste of Happiness.
            </p>

            <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#menu">Menu</a>
                <a href="#about">About Us</a>
                <a href="#contact">Contact</a>
            </div>

            <p className="copyright">
                © 2026 Brew Café. All Rights Reserved.
            </p>
        </footer>
    )
}

export default Footer