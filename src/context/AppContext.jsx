import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";


export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {

    const currency = import.meta.env.VITE_CURRENCY

    const navigate = useNavigate();
    const [user, setUser] = useState(null)
    const [isSeller, setIsSeller] = useState(null)
    const [showUserLogin, setShowUserLogin] = useState(false)
    const [products, setProducts] = useState([])
    const [cartItems, setCartItems] = useState({})
    const [searchQuery, setSearchQuery] = useState(false)


    // fetch dummy products
    const fetchProducts = async () => {
        setProducts(dummyProducts)
    }
    useEffect(() => {
        fetchProducts()
    }, [])

    // add to cart

    const addToCart = (itemId) => {
        let cartData = structuredClone(cartItems)
        if (cartData[itemId]) {
            cartData[itemId] += 1;
        } else {
            cartData[itemId] = 1;
        }
        setCartItems(cartData)
        toast.success('Added to Cart')
    }

    // update cart 
    const updataCartValue = (itemId , quantity) => {
        let cartData = structuredClone(cartItems)
        cartData[itemId] = quantity; 
        setCartItems(cartData)
        toast.success('cart updated')
    }
    
    // remove from cart 
    const removeFromCart = (itemId) => {
        let cartData = structuredClone(cartItems)

        if (cartData[itemId]) {
            cartData[itemId] -= 1;
            if (cartData[itemId] === 0) {
                delete cartData[itemId]
            }
        }
        toast.success(' Removed from cart')
        setCartItems(cartData)

    }

    // get cart count logic 
    const getCountCart = () => {
        let totalCount = 0;
        for (const item in cartItems) {
            totalCount += cartItems[item]
        }
        return totalCount;
    }

    // get total count of cart items for every products that i have in cart shopping

    const getTotalCountCart = () => {
           
        let totalCount = 0;
        for (const items in cartItems) {
            let ProductInfo = products.find((product) => product._id === items)
            if (cartItems[items] > 0) {
                totalCount +=ProductInfo.offerPrice  * cartItems[items]
            }
            
        }
        return Math.floor(totalCount * 100) / 100;
    }

    const value = {
        navigate, user, setUser, isSeller, setIsSeller,
        setShowUserLogin, showUserLogin, products,
        currency, addToCart, updataCartValue, removeFromCart, cartItems,
        searchQuery, setSearchQuery, getCountCart, 
        getTotalCountCart,

        
    }
    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
    return useContext(AppContext)
}