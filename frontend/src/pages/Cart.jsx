import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, remove, total } = useCart();
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Your Cart</h1>
      {items.length === 0 ? (
        <div>Cart is empty. <Link to="/" className="underline">Go shopping</Link></div>
      ) : (
        <div className="space-y-4">
          {items.map(i => (
            <div key={i.product._id} className="bg-white p-4 rounded shadow flex items-center gap-4">
              <img src={i.product.image} alt="" className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <div className="font-medium">{i.product.name}</div>
                <div className="text-sm text-gray-500">Qty: {i.qty}</div>
              </div>
              <div className="font-semibold">${(i.product.price * i.qty).toFixed(2)}</div>
              <button className="text-sm underline" onClick={() => remove(i.product._id)}>Remove</button>
            </div>
          ))}
          <div className="text-right font-semibold text-lg">Total: ${total.toFixed(2)}</div>
          <Link to="/checkout" className="inline-block px-4 py-2 rounded bg-black text-white">Checkout</Link>
        </div>
      )}
    </div>
  );
}
