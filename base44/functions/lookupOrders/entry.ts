import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { isEmail, toArray } from '../../shared/booknest.ts';

const shape = (order) => ({
  id: order.id,
  order_number: order.order_number,
  created_date: order.created_date,
  customer_name: order.customer_name,
  status: order.status,
  total: order.total,
  subtotal: order.subtotal,
  delivery_fee: order.delivery_fee,
  item_count: order.item_count,
  city: order.city,
  items: (order.items || []).map((item) => ({
    book_id: item.book_id,
    title: item.title,
    author: item.author,
    book_type: item.book_type,
    condition: item.condition,
    price: item.price,
    quantity: item.quantity,
  })),
});

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const email = String(body.email || '').trim().toLowerCase();

    if (!isEmail(email)) {
      return Response.json({ error: 'Enter the email address you used at checkout.' }, { status: 400 });
    }

    const orders = toArray(
      await base44.asServiceRole.entities.Order.filter(
        { customer_email: email },
        { sort: '-created_date', limit: 20 }
      )
    );

    return Response.json({ orders: orders.map(shape) });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}