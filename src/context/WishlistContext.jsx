
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nf-luxe-wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "nf-luxe-wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  const isInWishlist = (id) =>
    wishlist.some((product) => product.id === id);

  const toggleWishlist = (product) => {
    setWishlist((current) => {
      const alreadyAdded = current.some(
        (item) => item.id === product.id
      );

      if (alreadyAdded) {
        return current.filter(
          (item) => item.id !== product.id
        );
      }

      return [...current, product];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist((current) =>
      current.filter((product) => product.id !== id)
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
