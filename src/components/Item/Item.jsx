import { Link } from "react-router-dom";

const Item = ({ item }) => {
  return (
    <div className="card h-100">
      <img src={item.imagen} className="card-img-top" alt={item.nombre} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{item.nombre}</h5>
        <p className="card-text">${item.precio.toLocaleString("es-AR")}</p>
        <Link to={`/producto/${item.id}`} className="btn btn-primary mt-auto">
          Ver detalle
        </Link>
      </div>
    </div>
  );
};

export default Item;