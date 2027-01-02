
import "./Menu.css"
import { useEffect, useState } from "react"

function Menu({ cartItems = [], setCartCount, setCartItems }) {

    const [coffees, setCoffees] = useState([])

    // Fetch menu items from Spring Boot backend
    useEffect(() => {
        fetch("http://localhost:8080/api/menu")
            .then((response) => response.json())
            .then((data) => {
                setCoffees(data.map((item) => ({
                    ...item,
                    image: item.imageUrl
                })))
            })
            .catch((error) => {
                console.error("Error fetching menu:", error)
            })
    }, [])

    const updateQuantity = (coffee, change) => {

        const existingItem = cartItems.find(
            (item) => item.id === coffee.id
        )

        if (!existingItem && change === -1) return

        if (!existingItem && change === 1) {
            setCartItems((prevItems) => [
                ...prevItems,
                { ...coffee, quantity: 1 }
            ])
        } else {
            setCartItems((prevItems) =>
                prevItems
                    .map((item) =>
                        item.id === coffee.id
                            ? { ...item, quantity: item.quantity + change }
                            : item
                    )
                    .filter((item) => item.quantity > 0)
            )
        }

        setCartCount((prevCount) => Math.max(0, prevCount + change))
    }

    return (
        <section className="menu" id="menu">

            <div className="menu-heading">
                <p>OUR SPECIAL MENU</p>
                <h2>Explore Our Coffee</h2>
                <span>Freshly brewed happiness in every cup.</span>
            </div>

            <div className="backend-notice">
    <h3>☕ Something Special Is Brewing! ❤️</h3>

    <p>
        We're working behind the scenes to make your Brew Café
        experience even better! 🚀 Our backend is currently under
        development, and we're preparing a smoother, better way
        for you to enjoy your favourite treats.
    </p>

    <span>
        ✨ Stay tuned — something exciting is coming your way!
    </span>
</div>

            <div className="menu-container">

                {coffees.map((coffee) => (
                    <div className="menu-card" key={coffee.id}>

                        <img src={coffee.image} alt={coffee.name} />

                        <h3>{coffee.name}</h3>

                        <p>{coffee.description}</p>

                        <h4>₹{coffee.price}</h4>

                        {cartItems.find((item) => item.id === coffee.id) ? (
                            <div className="menu-quantity">
                                <button onClick={() => updateQuantity(coffee, -1)}>
                                    −
                                </button>

                                <span>
                                    {cartItems.find((item) => item.id === coffee.id).quantity}
                                </span>

                                <button onClick={() => updateQuantity(coffee, 1)}>
                                    +
                                </button>
                            </div>
                        ) : (
                            <button onClick={() => updateQuantity(coffee, 1)}>
                                Add to Cart
                            </button>
                        )}

                    </div>
                ))}

            </div>

        </section>
    )
}

export default Menu
