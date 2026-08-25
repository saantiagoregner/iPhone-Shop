import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import ItemCount from "../ItemCount/ItemCount";

const ItemDetail = ({ item }) => {
  const { addToCart } = useContext(CartContext);
  const [agregado, setAgregado] = useState(false);

  const handleAdd = (cantidad) => {
    addToCart(item, cantidad);
    setAgregado(true);
  };

  return (
    <div className="row">
      <div className="col-md-5">
        <img src={item.imagen} className="img-fluid rounded" alt={item.nombre} />
      </div>
      <div className="col-md-7">
        <h2>{item.nombre}</h2>
        <p className="text-muted text-capitalize">{item.categoria}</p>
        <h4>${item.precio.toLocaleString("es-AR")}</h4>
        <p>{item.descripcion}</p>
        <p><strong>Stock disponible:</strong> {item.stock}</p>

        {!agregado ? (
          <ItemCount stock={item.stock} onAdd={handleAdd} />
        ) : (
          <div className="mt-3">
            <p className="text-success fw-bold">¡Producto agregado al carrito!</p>
            <Link to="/carrito" className="btn btn-primary me-2">Ir al carrito</Link>
            <Link to="/" className="btn btn-outline-secondary">Seguir comprando</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetail;