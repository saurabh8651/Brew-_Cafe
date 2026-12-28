import { Link } from "react-router-dom"
import "./Cart.css"
function Cart({ cartItems , setCartItems, setCartCount}) {
    const totalPrice = cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity)
}, 0)
    return (
        <section className="cart" id="cart">
            <h2>Your Shopping Cart</h2>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <h2>Your Cart is Empty ☕</h2>
                    <p>Looks like you haven't added anything yet.</p>
                    <p>Explore our menu and find your favourite coffee!</p>
                    <Link to="/menu" className="continue-shopping-btn">
                        Explore Menu
                    </Link>
                </div>
            ) : (
                cartItems.map((item, index) => (
                    <div className="cart-item" key={index}>
                        <img src={item.image} alt={item.name} />
                        <div className="cart-details">
                            <h3>{item.name}</h3>
                        
                            <p>Price: ₹{item.price}</p>
                            <p>Subtotal: ₹{item.price * item.quantity}</p>
                        </div>
                        <div className="quantity-control">

    <button
        onClick={() => {
            setCartItems((prevItems) => {
                if (item.quantity === 1) {
                    return prevItems.filter(
                        (cartItem) => cartItem.id !== item.id
                    )
                }

                return prevItems.map((cartItem) =>
                    cartItem.id === item.id
                        ? { ...cartItem, quantity: cartItem.quantity - 1 }
                        : cartItem
                )
            })

            setCartCount((prevCount) => Math.max(0, prevCount - 1))
        }}
    >
        −
    </button>

    <span>{item.quantity}</span>

    <button
        onClick={() => {
            setCartItems((prevItems) =>
                prevItems.map((cartItem) =>
                    cartItem.id === item.id
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                )
            )

            setCartCount((prevCount) => prevCount + 1)
        }}
    >
        +
    </button>
    <button
    className="remove-btn"
    onClick={() => {
        setCartCount((prevCount) => prevCount - item.quantity)
        setCartItems((prevItems) =>
            prevItems.filter((cartItem) => cartItem.id !== item.id)
        )
    }}
>
    Remove
</button>

</div>
                    </div>
                ))
            )}
            <hr className="cart-divider" />
            <h3 className="cart-total">
                Total: ₹{totalPrice}
            </h3>
            <button className="checkout-btn"
                disabled={cartItems.length === 0}
                onClick={() => alert("Thank you for choosing Brew Café!")}>
                Proceed to Checkout
            </button>
        </section>
        
    )
}

export default Cart