import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [q, setQ] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await api.get('/products', { params: { category: category || undefined, q: q || undefined } });
      setProducts(data);
    };
    fetchProducts();
  }, [category, q]);

  const categories = ['Electronics', 'Clothing', 'Home'];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <input placeholder="Search products..." value={q} onChange={(e) => setQ(e.target.value)} className="border px-3 py-2 rounded w-full max-w-sm" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border px-3 py-2 rounded">
          <option value="">All</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p => (
          <Link key={p._id} to={`/product/${p._id}`} className="bg-white rounded-lg shadow hover:shadow-md transition overflow-hidden">
            <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <div className="font-medium">{p.name}</div>
              <div className="text-sm text-gray-500">{p.category}</div>
              <div className="mt-2 font-semibold">${p.price.toFixed(2)}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
