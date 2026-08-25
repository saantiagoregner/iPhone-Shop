import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, doc, updateDoc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { CartContext } from "../../context/CartContext";

const Checkout = () => {
const { cartItems, getTotalPrice, clearCart } = useContext(CartContext);
const navigate = useNavigate();

const [form, setForm] = useState({ nombre: "", email: "", telefono: "" });
const [enviando, setEnviando] = useState(false);
const [orderId, setOrderId] = useState(null);
const [error, setError] = useState(null);

const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);

    try {
    for (const item of cartItems) {
        const productRef = doc(db, "products", item.id);
        const productSnap = await getDoc(productRef);

        if (!productSnap.exists() || productSnap.data().stock < item.cantidad) {
        throw new Error(`No hay stock suficiente de ${item.nombre}.`);
        }
    }

    const order = {
        comprador: form,
        items: cartItems.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
        })),
        total: getTotalPrice(),
        fecha: new Date(),
    };


    const ordersRef = collection(db, "orders");
    const docRef = await addDoc(ordersRef, order);

    for (const item of cartItems) {
        const productRef = doc(db, "products", item.id);
        const productSnap = await getDoc(productRef);
        const stockActual = productSnap.data().stock;
        await updateDoc(productRef, { stock: stockActual - item.cantidad });
    }
    setOrderId(docRef.id);
    clearCart();
    } catch (err) {
    setError(err.message);
    } finally {
    setEnviando(false);
    }
};

if (orderId) {
    return (
    <div className="container mt-5 text-center">
        <h2 className="text-success">¡Compra confirmada!</h2>
        <p>Tu número de orden es:</p>
        <h4 className="fw-bold">{orderId}</h4>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
        Volver al catálogo
        </button>
    </div>
    );
 }

if (cartItems.length === 0) {
    return <p className="text-center mt-5">Tu carrito está vacío.</p>;
}

return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
    <h2>Finalizar compra</h2>
    <p>Total a pagar: <strong>${getTotalPrice().toLocaleString("es-AR")}</strong></p>

    {error && <div className="alert alert-danger">{error}</div>}

    <form onSubmit={handleSubmit}>
        <div className="mb-3">
        <label className="form-label">Nombre completo</label>
        <input
            type="text"
            className="form-control"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
        />
        </div>
        <div className="mb-3">
        <label className="form-label">Email</label>
        <input
            type="email"
            className="form-control"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
        />
        </div>
        <div className="mb-3">
        <label className="form-label">Teléfono</label>
        <input
            type="tel"
            className="form-control"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            required
        />
        </div>
        <button type="submit" className="btn btn-success w-100" disabled={enviando}>
        {enviando ? "Procesando..." : "Confirmar compra"}
        </button>
    </form>
    </div>
);
};

export default Checkout;