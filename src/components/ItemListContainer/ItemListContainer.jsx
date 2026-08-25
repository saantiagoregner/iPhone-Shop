import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemList from "../ItemList/ItemList";

const ItemListContainer = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoriaId } = useParams();

  useEffect(() => {
    setLoading(true);

    const productsRef = collection(db, "products");
    const consulta = categoriaId
      ? query(productsRef, where("categoria", "==", categoriaId))
      : productsRef;

    getDocs(consulta)
      .then((snapshot) => {
        const productos = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setItems(productos);
      })
      .catch((error) => {
        console.error("Error al traer productos:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoriaId]);

  if (loading) {
    return <p className="text-center mt-5">Cargando productos...</p>;
  }

  if (items.length === 0) {
    return <p className="text-center mt-5">No hay productos en esta categoría.</p>;
  }

  return (
    <div className="container mt-4">
      {categoriaId && <h2 className="mb-4 text-capitalize">{categoriaId}</h2>}
      <ItemList items={items} />
    </div>
  );
};

export default ItemListContainer;