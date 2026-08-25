import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useContext(CartContext);

  if (cartItems.length === 0) {
    return <p className="text-center mt-5">Tu carrito está vacío.</p>;
  }

  return (
    <div className="container mt-4">
      <h2>Carrito de compras</h2>
      {cartItems.map((item) => {
        const subtotal = item.precio * item.cantidad;
        return (
          <div key={item.id} className="border-bottom py-2">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <strong>{item.nombre}</strong> — ${item.precio.toLocaleString("es-AR")} c/u
              </div>
              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                >
                  -
                </button>
                <span>{item.cantidad}</span>
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                  disabled={item.cantidad >= item.stock}
                >
                  +
                </button>
                <button className="btn btn-sm btn-danger ms-2" onClick={() => removeFromCart(item.id)}>
                  Quitar
                </button>
              </div>
            </div>
            <div className="d-flex justify-content-between">
              {item.cantidad >= item.stock && (
                <p className="text-danger small mb-0 mt-1">Alcanzaste el stock disponible ({item.stock}).</p>
              )}
              <p className="text-muted small mb-0 mt-1 ms-auto">
                Subtotal: ${subtotal.toLocaleString("es-AR")}
              </p>
            </div>
          </div>
        );
      })}
      <div className="mt-3 d-flex justify-content-between align-items-center">
        <h4>Total: ${getTotalPrice().toLocaleString("es-AR")}</h4>
        <div>
          <button className="btn btn-outline-secondary me-2" onClick={clearCart}>
            Vaciar carrito
          </button>
          <Link to="/checkout" className="btn btn-success">
            Finalizar compra
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;