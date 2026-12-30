import "./Contact.css"
function Contact() {
    return (
        <section className="contact" id="contact">
            <div className="contact-content">
                <p>GET IN TOUCH</p>

                <h2>We'd Love to Hear From You</h2>

                <p>
                    Have a question or feedback?
                    Visit Brew Café or get in touch with us.
                </p>

                <div className="contact-details">
                    <p>
                        Location:{" "}
                        <a
                            href="https://maps.app.goo.gl/1Q4r7zk5WHZsvrg46"
                            target="_blank"
                            rel="noopener noreferrer"
                         >
                            Duhai, Ghaziabad, U.P., India
                        </a>
                    </p>
                    <p>
                         Email: <a href="mailto:brewcafe@gmail.com">
                            brewcafe@gmail.com
                        </a>
                    </p>

                    <p>
                        Phone: <a href="tel:+91 9300000016">
                        +91 9300000016
                        </a>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Contact