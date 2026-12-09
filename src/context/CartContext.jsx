
import {
  createContext,
  useContext,
  useReducer,
  useEffect
} from "react";

const CartContext = createContext();

const initialState = {
  cart: JSON.parse(localStorage.getItem("nf-luxe-cart")) || []
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.cart.find(
        item => item.id === action.payload.id
      );

      if (existing) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }

      return {
        ...state,
        cart: [
          ...state.cart,
          { ...action.payload, quantity: 1 }
        ]
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(
          item => item.id !== action.payload
        )
      };

    case "INCREASE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };

    case "DECREASE_QUANTITY":
      return {
        ...state,
        cart: state.cart
          .map(item =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter(item => item.quantity > 0)
      };

    case "CLEAR_CART":
      return {
        ...state,
        cart: []
      };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  useEffect(() => {
    localStorage.setItem(
      "nf-luxe-cart",
      JSON.stringify(state.cart)
    );
  }, [state.cart]);

  const addToCart = product => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product
    });
  };

  const removeFromCart = id => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: id
    });
  };

  const increaseQuantity = id => {
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: id
    });
  };

  const decreaseQuantity = id => {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: id
    });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const cartCount = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        cartCount,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
