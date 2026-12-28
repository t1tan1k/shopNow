import { createContext, useEffect, useState } from "react";

export const WishlistContext = createContext()

export function WishlistProvider({ children}) {
    const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('wishlist')) || [])

    useEffect(() => {
      localStorage.setItem('wishlist', JSON.stringify(wishlist))
    }, [wishlist])
    
    return (
      <WishlistContext.Provider value={{ wishlist, setWishlist}}>
        {children}
      </WishlistContext.Provider>
    )
}