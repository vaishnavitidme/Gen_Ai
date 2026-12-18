import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Lock, ShoppingBag } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCart } from '@/lib/cart';
import { readProfile, saveProfile } from '@/lib/profile';
import { rupees } from '@/lib/format';

const FREE_DELIVERY_ABOVE = 999;

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const profile = readProfile();

  const [form, setForm] = useState({
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
    address: '',
    city: '',
    pincode: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const delivery = subtotal >= FREE_DELIVERY_ABOVE ? 0 : 49;
  const total = subtotal + delivery;
  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const validate = () => {
    if (form.name.trim().length < 2) return 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) return 'Enter a valid email address.';
    if (form.phone.replace(/\D/g, '').length < 10) return 'Enter a valid mobile number.';
    if (form.address.trim().length < 8) return 'Enter your full delivery address.';
    if (form.city.trim().length < 2) return 'Enter your city.';
    if (!/^\d{5,6}$/.test(form.pincode.trim())) return 'Enter a valid 6-digit pincode.';
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }

    setSubmitting(true);
    try {
      const response = await base44.functions.invoke('placeOrder', {
        customer: {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          pincode: form.pincode.trim(),
        },
        items: items.map((item) => ({ id: item.id, quantity: item.quantity })),
      });

      const order = response.data?.order;
      if (!order) {
        setError(response.data?.error || 'Could not place the order.');
        return;
      }

      saveProfile({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() });
      clear();
      navigate(`/order/${order.order_number}?email=${encodeURIComponent(order.customer_email)}`);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Could not place the order.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!items.length) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-primary shadow-sm">
          <ShoppingBag className="h-7 w-7" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold">Nothing to check out</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your cart is empty, so there is no order to place yet.
        </p>
        <Link
          to="/new-books"
          className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          Find a book
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Checkout</p>
      <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">Delivery details</h1>
      <p className="mt-2 text-[13.5px] text-muted-foreground">
        This prototype uses a simulated checkout — no payment is taken and no card details are asked for.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit} className="rounded-2xl border border-border/70 bg-white p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="name" className="text-[12.5px] text-slate-600">Full name</Label>
              <Input id="name" value={form.name} onChange={set('name')} className="mt-1.5 h-11 rounded-xl" placeholder="Aarav Sharma" />
            </div>
            <div>
              <Label htmlFor="email" className="text-[12.5px] text-slate-600">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={set('email')} className="mt-1.5 h-11 rounded-xl" placeholder="you@student.edu" />
            </div>
            <div>
              <Label htmlFor="phone" className="text-[12.5px] text-slate-600">Mobile number</Label>
              <Input id="phone" value={form.phone} onChange={set('phone')} className="mt-1.5 h-11 rounded-xl" placeholder="98765 43210" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="address" className="text-[12.5px] text-slate-600">Delivery address</Label>
              <Textarea id="address" value={form.address} onChange={set('address')} rows={3} className="mt-1.5 rounded-xl" placeholder="Hostel / flat, street, landmark" />
            </div>
            <div>
              <Label htmlFor="city" className="text-[12.5px] text-slate-600">City</Label>
              <Input id="city" value={form.city} onChange={set('city')} className="mt-1.5 h-11 rounded-xl" placeholder="Bengaluru" />
            </div>
            <div>
              <Label htmlFor="pincode" className="text-[12.5px] text-slate-600">Pincode</Label>
              <Input id="pincode" value={form.pincode} onChange={set('pincode')} className="mt-1.5 h-11 rounded-xl" placeholder="560001" />
            </div>
          </div>

          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-[12.5px] text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={submitting}
            className="mt-5 h-11 w-full rounded-full bg-primary text-sm font-semibold hover:bg-primary/90"
          >
            {submitting ? 'Placing your order…' : `Place order · ${rupees(total)}`}
          </Button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
            <Lock className="h-3 w-3" /> Simulated checkout · no payment gateway
          </p>
        </form>

        <aside className="h-fit rounded-2xl border border-border/70 bg-white p-5 lg:sticky lg:top-24">
          <h2 className="text-sm font-bold text-primary">Your books</h2>
          <ul className="mt-3 space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-3 text-[13px]">
                <div>
                  <p className="font-medium leading-snug text-primary">{item.title}</p>
                  <p className="text-[11.5px] text-muted-foreground">
                    {item.book_type === 'used' ? 'Second-hand' : 'New'} · Qty {item.quantity}
                  </p>
                </div>
                <span className="shrink-0 font-semibold text-primary">
                  {rupees(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-border/70 pt-4 text-[13px]">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-medium text-primary">{rupees(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery</span>
              <span className="font-medium text-primary">{delivery === 0 ? 'Free' : rupees(delivery)}</span>
            </div>
            <div className="flex justify-between pt-2 text-base">
              <span className="font-semibold text-primary">Total</span>
              <span className="font-extrabold text-primary">{rupees(total)}</span>
            </div>
          </div>

          <Link to="/cart" className="mt-4 block text-center text-[12px] font-medium text-slate-500 hover:text-primary">
            Edit cart
          </Link>
        </aside>
      </div>
    </div>
  );
}