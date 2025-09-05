import { useEffect, useState } from 'react';
import api from '../api/axios.js';

export default function AdminDashboard() {
  const [form, setForm] = useState({ name: '', image: '', category: 'Electronics', description: '', price: 0, countInStock: 0 });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const load = async () => {
    const { data } = await api.get('/products');
    setProducts(data);
    const o = await api.get('/orders/admin');
    setOrders(o.data);
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/products', form);
    setForm({ name: '', image: '', category: 'Electronics', description: '', price: 0, countInStock: 0 });
    await load();
  };

  const del = async (id) => { await api.delete(`/products/${id}`); await load(); };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <form onSubmit={submit} className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-3">Add Product</h2>
        <div className="grid grid-cols-2 gap-3">
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="border px-3 py-2 rounded" />
          <input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} className="border px-3 py-2 rounded" />
          <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="border px-3 py-2 rounded">
            <option>Electronics</option><option>Clothing</option><option>Home</option>
          </select>
          <input placeholder="Price" type="number" step="0.01" value={form.price} onChange={e=>setForm({...form,price:+e.target.value})} className="border px-3 py-2 rounded" />
          <input placeholder="Stock" type="number" value={form.countInStock} onChange={e=>setForm({...form,countInStock:+e.target.value})} className="border px-3 py-2 rounded" />
        </div>
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="border px-3 py-2 rounded w-full mt-3"></textarea>
        <button className="mt-3 px-4 py-2 bg-black text-white rounded">Create</button>
      </form>

      <div>
        <h2 className="font-semibold mb-3">Products</h2>
        <div className="space-y-3">
          {products.map(p => (
            <div key={p._id} className="bg-white p-3 rounded shadow flex items-center gap-3">
              <img src={p.image} alt="" className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-gray-500">${p.price.toFixed(2)} • {p.category}</div>
              </div>
              <button onClick={() => del(p._id)} className="text-sm underline">Delete</button>
            </div>
          ))}
        </div>

        <h2 className="font-semibold mt-8 mb-3">Orders</h2>
        <div className="space-y-3">
          {orders.map(o => (
            <div key={o._id} className="bg-white p-3 rounded shadow">
              <div className="font-medium">Order #{o._id.slice(-6)}</div>
              <div className="text-sm text-gray-500">${o.totalPrice.toFixed(2)} • {new Date(o.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
