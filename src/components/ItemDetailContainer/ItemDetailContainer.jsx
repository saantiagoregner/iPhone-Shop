import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemDetail from "../ItemDetail/ItemDetail";

const ItemDetailContainer = () => {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const { productId } = useParams();

  useEffect(() => {
    setLoading(true);

    const docRef = doc(db, "products", productId);

    getDoc(docRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setItem({ id: snapshot.id, ...snapshot.data() });
        } else {
          setItem(null);
        }
      })
      .catch((error) => {
        console.error("Error al traer el producto:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [productId]);

  if (loading) {
    return <p className="text-center mt-5">Cargando producto...</p>;
  }

  if (!item) {
    return <p className="text-center mt-5">Producto no encontrado.</p>;
  }

  return (
    <div className="container mt-4">
      <ItemDetail item={item} />
    </div>
  );
};

export default ItemDetailContainer;