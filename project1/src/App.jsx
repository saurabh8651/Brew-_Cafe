import { useState } from "react"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Menu from "./pages/Menu"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Footer from "./components/Footer"
import Cart from "./pages/Cart"
import { Routes, Route } from "react-router-dom"
function App() {
    const[cartCount,setCartCount]=useState(0);
    const [cartItems, setCartItems] = useState([]);

    return (
        <div>
            <Navbar  cartCount ={cartCount}/>
            <Routes>
    <Route path="/" element={
        <>
            <Home />
            <Menu
                cartItems={cartItems}
                setCartCount={setCartCount}
                setCartItems={setCartItems}
            />
            <About />
            <Contact />
            <Footer />
        </>
    } />

    <Route path="/menu" element={
        <Menu
            cartItems={cartItems}
            setCartCount={setCartCount}
            setCartItems={setCartItems}
        />
    } />
    <Route path="/cart" element={
    <Cart
        cartItems={cartItems}
        setCartItems={setCartItems}
        setCartCount={setCartCount}
    />
} />
</Routes>
            
        </div>
    )
}

export default App
