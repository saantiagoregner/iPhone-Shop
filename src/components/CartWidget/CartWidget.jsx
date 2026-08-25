import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

const CartWidget = () => {
  const { getTotalItems } = useContext(CartContext);
  const total = getTotalItems();

  return (
    <Link to="/carrito" className="nav-link text-white position-relative">
      Carrito
      {total > 0 && (
        <span className="badge bg-danger ms-1">{total}</span>
      )}
    </Link>
  );
};

export default CartWidget;