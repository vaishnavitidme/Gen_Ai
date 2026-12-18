import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { isEmail, isPhone, makeOrderNumber, toArray, FREE_DELIVERY_ABOVE, DELIVERY_FEE } from '../../shared/booknest.ts';

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const customer = body.customer || {};
    const rawItems = Array.isArray(body.items) ? body.items.slice(0, 20) : [];

    if (!rawItems.length) {
      return Response.json({ error: 'Your cart is empty.' }, { status: 400 });
    }

    const name = String(customer.name || '').trim();
    const email = String(customer.email || '').trim().toLowerCase();
    const phone = String(customer.phone || '').trim();
    const address = String(customer.address || '').trim();
    const city = String(customer.city || '').trim();
    const pincode = String(customer.pincode || '').trim();

    if (name.length < 2) return Response.json({ error: 'Enter your full name.' }, { status: 400 });
    if (!isEmail(email)) return Response.json({ error: 'Enter a valid email address.' }, { status: 400 });
    if (!isPhone(phone)) return Response.json({ error: 'Enter a valid mobile number.' }, { status: 400 });
    if (address.length < 8) return Response.json({ error: 'Enter your full delivery address.' }, { status: 400 });
    if (city.length < 2) return Response.json({ error: 'Enter your city.' }, { status: 400 });
    if (!/^\d{5,6}$/.test(pincode)) return Response.json({ error: 'Enter a valid 6-digit pincode.' }, { status: 400 });

    const wanted = rawItems
      .map((item) => ({ id: String(item.id || ''), quantity: Math.max(1, Math.min(10, Number(item.quantity) || 1)) }))
      .filter((item) => item.id);

    if (!wanted.length) return Response.json({ error: 'Your cart is empty.' }, { status: 400 });

    const ids = [...new Set(wanted.map((i) => i.id))];
    const found = toArray(await base44.asServiceRole.entities.Book.filter({ id: { $in: ids } }));
    const byId = new Map(found.map((book) => [book.id, book]));

    const lineItems = [];
    for (const item of wanted) {
      const book = byId.get(item.id);
      if (!book) return Response.json({ error: 'One of the books in your cart is no longer listed.' }, { status: 409 });
      if (book.listing_status !== 'approved') {
        return Response.json({ error: `"${book.title}" is awaiting approval and cannot be ordered yet.` }, { status: 409 });
      }
      const stock = Number(book.stock) || 0;
      if (stock < item.quantity) {
        return Response.json(
          { error: `Only ${stock} ${stock === 1 ? 'copy' : 'copies'} of "${book.title}" available.` },
          { status: 409 }
        );
      }
      lineItems.push({
        book_id: book.id,
        title: book.title,
        author: book.author,
        category: book.category,
        book_type: book.book_type,
        condition: book.condition || null,
        price: Number(book.price) || 0,
        quantity: item.quantity,
        remaining: stock - item.quantity,
      });
    }

    const subtotal = lineItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
    const total = subtotal + deliveryFee;
    const itemCount = lineItems.reduce((sum, item) => sum + item.quantity, 0);

    await Promise.allSettled(
      lineItems.map((item) =>
        base44.asServiceRole.entities.Book.update(item.book_id, { stock: item.remaining })
      )
    );

    const order = await base44.asServiceRole.entities.Order.create({
      order_number: makeOrderNumber(),
      customer_name: name,
      customer_email: email,
      customer_phone: phone,
      address,
      city,
      pincode,
      items: lineItems.map(({ remaining, ...rest }) => rest),
      item_count: itemCount,
      subtotal,
      delivery_fee: deliveryFee,
      total,
      status: 'Pending',
    });

    return Response.json({ order });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}