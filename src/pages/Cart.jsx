import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, changeQuantity, removeFromCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty">
        <h2>Your cart is empty</h2>
        <Link to="/">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />

          <div className="cart-info">
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>

          <div className="qty">
            <button onClick={() => changeQuantity(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => changeQuantity(item.id, 1)}>+</button>
          </div>

          <p className="line-total">
            ${(item.price * item.quantity).toFixed(2)}
          </p>

          <button className="remove" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3 className="total">Total: ${totalPrice.toFixed(2)}</h3>
    </div>
  );
}

export default Cart;