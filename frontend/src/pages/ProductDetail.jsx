import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const { add } = useCart();

  useEffect(() => {
    (async () => {
      const { data } = await api.get(`/products/${id}`);
      setP(data);
    })();
  }, [id]);

  if (!p) return <div>Loading...</div>;
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img src={p.image} alt={p.name} className="w-full rounded" />
      <div>
        <h1 className="text-2xl font-semibold">{p.name}</h1>
        <div className="text-gray-600 mt-2">{p.category}</div>
        <p className="mt-4">{p.description}</p>
        <div className="mt-4 text-xl font-bold">${p.price.toFixed(2)}</div>
        <button className="mt-6 px-4 py-2 rounded bg-black text-white" onClick={() => add(p, 1)}>Add to Cart</button>
      </div>
    </div>
  );
}
