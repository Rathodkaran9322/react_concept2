import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const { cart, removeFromCart } = useContext(CartContext);


  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div>
      <h2> Cart</h2>

      <h3>Total Items: {cart.length}</h3>

      {cart.length === 0 ? (
        <p>Your Cart is Empty!</p>
      ) : (
        cart.map((item, index) => (
          <div key={index}>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))
      )}

      <h2>Total Price: ₹{total}</h2>
    </div>
  );
}

export default Cart;