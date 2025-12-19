import { createContext, useContext, useEffect, useState, useRef } from "react";
import { updateUserCart, clearUserCart, getUserDetails } from "../utils/api";

export const CART_STORAGE_KEY = "userCart";
const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};

export const CartProvider = ({ children, isAuthenticated }) => {
    const [cartServices, setCartServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Ref for debouncing cart updates
    const updateTimeoutRef = useRef(null);

    // Initialize and handle auth state changes
    useEffect(() => {
        const initializeCart = async () => {
            try {
                setLoading(true);
                if (isAuthenticated) {
                    const response = await getUserDetails();
                    if (response.user && Array.isArray(response.user.cart)) {
                        const localCart = JSON.parse(
                            localStorage.getItem(CART_STORAGE_KEY) || "[]"
                        );

                        // Transform server cart
                        const transformedServerCart = response.user.cart.map(
                            (item) => ({
                                _id: item.service,
                                quantity: item.quantity,
                                title: item.title,
                                OurPrice: item.OurPrice,
                                category: item.category,
                                type: item.type,
                                time: item.time,
                                MRP: item.MRP,
                                description: item.description,
                                image: item.image,
                            })
                        );

                        if (localCart.length > 0) {
                            // Merge carts only if there are items in local storage
                            const mergedCart = await mergeCartsOnLogin(
                                localCart,
                                transformedServerCart
                            );
                            setCartServices(mergedCart);
                            localStorage.removeItem(CART_STORAGE_KEY);
                        } else {
                            // Use server cart if no local cart
                            setCartServices(transformedServerCart);
                        }
                    }
                } else {
                    // Not authenticated - use local storage
                    const localCart = JSON.parse(
                        localStorage.getItem(CART_STORAGE_KEY) || "[]"
                    );
                    setCartServices(localCart);
                }
            } catch (err) {
                console.error("Cart initialization error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        initializeCart();
    }, [isAuthenticated]);

    const mergeCartsOnLogin = async (localCart, serverCart) => {
        const mergedCart = [...serverCart];

        localCart.forEach((localItem) => {
            const existingItem = mergedCart.find(
                (item) => item._id === localItem._id
            );
            if (existingItem) {
                existingItem.quantity += localItem.quantity;
            } else {
                mergedCart.push(localItem);
            }
        });

        // Update server with merged cart (debounced)
        scheduleCartUpdate(mergedCart);

        return mergedCart;
    };

    // Debounced cart update to prevent VersionError
    const scheduleCartUpdate = (newCart) => {
        if (!isAuthenticated) return; // Only update server for authenticated users
        if (updateTimeoutRef.current) clearTimeout(updateTimeoutRef.current);
        updateTimeoutRef.current = setTimeout(async () => {
            try {
                await updateUserCart(newCart);
            } catch (err) {
                console.error("Error updating cart:", err);
            }
        }, 300); // 300ms debounce
    };

    const addToCart = (service) => {
        setCartServices((prevServices) => {
            const existingItemIndex = prevServices.findIndex(
                (item) => item._id === service._id
            );

            let updatedCart;
            if (existingItemIndex !== -1) {
                updatedCart = [...prevServices];
                updatedCart[existingItemIndex] = {
                    ...updatedCart[existingItemIndex],
                    quantity: updatedCart[existingItemIndex].quantity + 1,
                };
            } else {
                updatedCart = [...prevServices, { ...service, quantity: 1 }];
            }

            scheduleCartUpdate(updatedCart);
            return updatedCart;
        });
    };

    const removeFromCart = (service) => {
        setCartServices((prevServices) => {
            const existingItem = prevServices.find(
                (item) => item._id === service._id
            );

            let updatedCart;
            if (existingItem && existingItem.quantity > 1) {
                updatedCart = prevServices.map((item) =>
                    item._id === service._id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            } else {
                updatedCart = prevServices.filter(
                    (item) => item._id !== service._id
                );
            }

            scheduleCartUpdate(updatedCart);
            return updatedCart;
        });
    };

    const clearCart = async () => {
        setCartServices([]);
        if (isAuthenticated) {
            try {
                await clearUserCart();
            } catch (err) {
                console.error("Error clearing server cart:", err);
            }
        } else {
            localStorage.removeItem(CART_STORAGE_KEY);
        }
    };

    const getCartSubTotal = () => {
        const totalInclusive = cartServices.reduce(
            (total, item) => total + item.OurPrice * item.quantity,
            0
        );
        const tax = totalInclusive * 0.18;
        return (totalInclusive - tax).toFixed(2);
    };

    const getCartTax = () => {
        return (
            cartServices.reduce(
                (total, item) => total + item.OurPrice * item.quantity,
                0
            ) * 0.18
        ).toFixed(2);
    };

    const getCartTotal = () => {
        return cartServices
            .reduce((total, item) => total + item.OurPrice * item.quantity, 0)
            .toFixed(2);
    };

    const getCartCount = () => {
        return cartServices.reduce((count, item) => count + item.quantity, 0);
    };

    const findCartItem = (serviceId) => {
        return cartServices.find((item) => item._id === serviceId);
    };

    return (
        <CartContext.Provider
            value={{
                cartServices,
                loading,
                error,
                addToCart,
                removeFromCart,
                clearCart,
                getCartSubTotal,
                getCartTax,
                getCartTotal,
                getCartCount,
                findCartItem,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export { CartContext };
