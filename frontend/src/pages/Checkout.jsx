import { useEffect, useMemo, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import api from '../api/axios.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const { items, clear, total } = useCart();
  const { user } = useAuth();
  const nav = useNavigate();
  const [clientSecret, setClientSecret] = useState('');
  const disabled = !stripe || !elements || items.length === 0;
  const serverItems = useMemo(() => items.map(i => ({ productId: i.product._id, qty: i.qty })), [items]);

  useEffect(() => {
    (async () => {
      if (items.length === 0) return;
      const { data } = await api.post('/checkout/create-payment-intent', { items: serverItems });
      setClientSecret(data.clientSecret);
    })();
  }, [serverItems, items.length]);

  const pay = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    const { error, paymentIntent } = await stripe.confirmPayment({ elements, redirect: 'if_required' });
    if (error) {
      alert(error.message);
      return;
    }
    await api.post('/orders', { items: serverItems, paymentIntentId: paymentIntent.id });
    clear();
    alert('Payment success!');
    nav('/');
  };

  if (!user) return <div>Please log in to checkout.</div>;
  if (!clientSecret) return <div>Loading payment...</div>;

  return (
    <form onSubmit={pay} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <div className="mb-4">Total: <strong>${total.toFixed(2)}</strong></div>
      <PaymentElement />
      <button disabled={disabled} className="mt-4 w-full bg-black text-white py-2 rounded">Pay</button>
    </form>
  );
}

export default function Checkout() {
  return (
    <Elements stripe={stripePromise} options={{ appearance: { theme: 'stripe' } }}>
      <CheckoutForm />
    </Elements>
  );
}
