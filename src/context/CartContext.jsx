import React, { Children, createContext, useContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();
const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const[wishlist,setWishlist] = useState([]);

  {
    /*---Add to cart----*/
  }
  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
      toast.success("Product quantity increased");
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast.success("Product is added to the cart");
    }
  };

  {
    /*---Remove cart---*/
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id != productId));
    toast.success("Product is deleted from cart");
  };

  {
    /*--Update quantity ----*/
  }

  const updateQuantity = (productId, delta) => {
    setCart(
      cart.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(item.quantity + delta, 1) }
          : item,
      ),
    );
   if(delta===1)
   {
    toast.success("Product quantity  increased");
   }
   else
   {
    toast.success("Product quantity  decreased");
   }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);


   {/* whishlist logic*/}

   const toggleWishlist = (product) => {
  const exists = wishlist.find((item) => item.id === product.id);

  if (exists) {
    setWishlist(wishlist.filter((item) => item.id !== product.id));
  } else {
    setWishlist([...wishlist, product]);
  }
};

console.log(wishlist);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        total,
        wishlist,
        toggleWishlist
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

export default CartProvider;
