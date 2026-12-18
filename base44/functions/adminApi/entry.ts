import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { ADMIN_PASSCODE, toArray, isEmail } from '../../shared/booknest.ts';

const CATEGORIES = [
  'Engineering',
  'Computer Science',
  'Artificial Intelligence',
  'Programming',
  'Mathematics',
  'Business',
  'Competitive Exams',
  'Fiction and Novels',
];

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    if (!body || body.passcode !== ADMIN_PASSCODE) {
      return Response.json({ error: 'Incorrect admin passcode.' }, { status: 403 });
    }

    const db = base44.asServiceRole.entities;
    const action = String(body.action || '');
    const data = body.data || {};

    if (action === 'overview') {
      const books = toArray(await db.Book.filter({}, { sort: '-created_date', limit: 400 }));
      const orders = toArray(await db.Order.filter({}, { sort: '-created_date', limit: 200 }));
      const users = toArray(await db.User.list());

      const paid = orders.filter((o) => o.status !== 'Cancelled');
      let newSales = 0;
      let usedSales = 0;
      const tally = new Map();

      paid.forEach((order) => {
        (order.items || []).forEach((item) => {
          const amount = (Number(item.price) || 0) * (Number(item.quantity) || 0);
          if (item.book_type === 'used') usedSales += amount;
          else newSales += amount;
          const entry = tally.get(item.title) || { title: item.title, copies: 0, revenue: 0 };
          entry.copies += Number(item.quantity) || 0;
          entry.revenue += amount;
          tally.set(item.title, entry);
        });
      });

      const popular = [...tally.values()].sort((a, b) => b.copies - a.copies).slice(0, 5);

      return Response.json({
        stats: {
          totalBooks: books.length,
          newBooks: books.filter((b) => b.book_type === 'new').length,
          usedBooks: books.filter((b) => b.book_type === 'used').length,
          pendingListings: books.filter((b) => b.book_type === 'used' && b.listing_status === 'pending').length,
          totalOrders: orders.length,
          totalSales: paid.reduce((sum, o) => sum + (Number(o.total) || 0), 0),
          newSales,
          usedSales,
          popular,
          totalUsers: users.length,
        },
        orders: orders.slice(0, 60),
        books: books.slice(0, 200),
        users: users
          .slice()
          .sort((a, b) => String(b.created_date || '').localeCompare(String(a.created_date || '')))
          .slice(0, 300)
          .map((u) => ({
            id: u.id,
            display_name: u.display_name || '',
            full_name: u.full_name || '',
            email: u.email || '',
            role: u.role || 'user',
            account_status: u.account_status || 'active',
            created_date: u.created_date || '',
          })),
        categories: CATEGORIES,
      });
    }

    if (action === 'updateOrderStatus') {
      const status = String(data.status || '');
      if (!['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].includes(status)) {
        return Response.json({ error: 'Unknown order status.' }, { status: 400 });
      }
      if (!data.order_id) return Response.json({ error: 'Missing order.' }, { status: 400 });
      const updated = await db.Order.update(data.order_id, { status });
      return Response.json({ order: updated });
    }

    if (action === 'setListingStatus') {
      const status = String(data.status || '');
      if (!['approved', 'rejected', 'pending'].includes(status)) {
        return Response.json({ error: 'Unknown listing status.' }, { status: 400 });
      }
      if (!data.book_id) return Response.json({ error: 'Missing listing.' }, { status: 400 });
      const updated = await db.Book.update(data.book_id, {
        listing_status: status,
        review_note: String(data.note || ''),
      });
      return Response.json({ book: updated });
    }

    if (action === 'deleteBook') {
      if (!data.book_id) return Response.json({ error: 'Missing book.' }, { status: 400 });
      await db.Book.delete(data.book_id);
      return Response.json({ ok: true });
    }

    if (action === 'saveBook') {
      const book = data.book || {};
      const title = String(book.title || '').trim();
      const author = String(book.author || '').trim();
      const category = String(book.category || '');
      const price = Number(book.price);

      if (!title) return Response.json({ error: 'Title is required.' }, { status: 400 });
      if (!author) return Response.json({ error: 'Author is required.' }, { status: 400 });
      if (!CATEGORIES.includes(category)) return Response.json({ error: 'Choose a category.' }, { status: 400 });
      if (!Number.isFinite(price) || price <= 0) return Response.json({ error: 'Enter a valid price.' }, { status: 400 });

      const payload = {
        title,
        author,
        category,
        price,
        original_price: Number(book.original_price) || null,
        book_type: book.book_type === 'used' ? 'used' : 'new',
        condition: book.book_type === 'used' ? book.condition || 'Good' : null,
        description: String(book.description || ''),
        cover_url: String(book.cover_url || ''),
        publisher: String(book.publisher || ''),
        edition: String(book.edition || ''),
        stock: Math.max(0, Number(book.stock) || 0),
        degree: String(book.degree || ''),
        branch: String(book.branch || ''),
        semester: String(book.semester || ''),
        subject: String(book.subject || ''),
        level: book.level || 'Beginner',
        featured: Boolean(book.featured),
        listing_status: book.book_type === 'used' ? book.listing_status || 'approved' : 'approved',
      };

      if (book.id) {
        const updated = await db.Book.update(book.id, payload);
        return Response.json({ book: updated });
      }

      const created = await db.Book.create({
        ...payload,
        seller_name: String(book.seller_name || 'BookNest'),
        seller_email: String(book.seller_email || ''),
        seller_phone: String(book.seller_phone || ''),
      });
      return Response.json({ book: created });
    }

    if (action === 'setUserStatus') {
      const status = String(data.status || '');
      if (!['active', 'disabled'].includes(status)) {
        return Response.json({ error: 'Unknown account status.' }, { status: 400 });
      }
      if (!data.user_id) return Response.json({ error: 'Missing user.' }, { status: 400 });
      const updated = await db.User.update(data.user_id, { account_status: status });
      return Response.json({ user: { id: updated.id, account_status: updated.account_status } });
    }

    if (action === 'deleteOrder') {
      if (!data.order_id) return Response.json({ error: 'Missing order.' }, { status: 400 });
      await db.Order.delete(data.order_id);
      return Response.json({ ok: true });
    }

    if (action === 'submissions') {
      const books = toArray(await db.Book.filter({}, { sort: '-created_date', limit: 400 }));
      return Response.json({ books });
    }

    return Response.json({ error: 'Unknown action.' }, { status: 400 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}