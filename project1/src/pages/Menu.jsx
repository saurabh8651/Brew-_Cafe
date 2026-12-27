import "./Menu.css"

function Menu({cartItems=[],setCartCount, setCartItems}) {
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

    const coffees = [
        {
            id: 1,
            name: "South Indian Filter Coffee",
            description: "Traditional filter coffee with rich aroma.",
            price: 60,
            image: "/filter-coffee.jpg"
        },
        {
            id: 2,
            name: "Cold Coffee",
            description: "Chilled coffee with creamy goodness.",
            price: 120,
            image: "/cold-coffee.jpg"
        },
        {
            id: 3,
            name: "Cappuccino",
            description: "Espresso topped with smooth milk foam.",
            price: 110,
            image: "/cappuccino.jpg"
        },
        {
        id: 4,
        name: "Chocolate Mocha",
        description: "Coffee blended with rich chocolate.",
        price: 140,
        image: "/chocolate-mocha.jpg"
    },
    {
        id: 5,
        name: "Masala Chai",
        description: "Indian tea infused with aromatic spices.",
        price: 40,
        image: "/masala-chai.jpg"
    },
    {
        id: 6,
        name: "Bun Maska",
        description: "Soft buttery bun, perfect with hot coffee.",
        price: 50,
        image: "/bun-maska.jpg"
    }
    ]

    return (
        <section className="menu" id="menu">

            <div className="menu-heading">
                <p>OUR SPECIAL MENU</p>
                <h2>Explore Our Coffee</h2>
                <span>Freshly brewed happiness in every cup.</span>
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