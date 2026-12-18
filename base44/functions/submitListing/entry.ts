import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { isEmail, isPhone } from '../../shared/booknest.ts';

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
    const listing = body.listing || {};

    const title = String(listing.title || '').trim();
    const author = String(listing.author || '').trim();
    const category = String(listing.category || '').trim();
    const condition = String(listing.condition || '').trim();
    const description = String(listing.description || '').trim();
    const sellerName = String(listing.seller_name || '').trim();
    const sellerEmail = String(listing.seller_email || '').trim().toLowerCase();
    const sellerPhone = String(listing.seller_phone || '').trim();
    const price = Number(listing.price);
    const originalPrice = Number(listing.original_price) || null;

    if (title.length < 2) return Response.json({ error: 'Enter the book title.' }, { status: 400 });
    if (author.length < 2) return Response.json({ error: 'Enter the author name.' }, { status: 400 });
    if (!CATEGORIES.includes(category)) return Response.json({ error: 'Choose a category.' }, { status: 400 });
    if (!['Like New', 'Good', 'Acceptable'].includes(condition)) {
      return Response.json({ error: 'Choose the book condition.' }, { status: 400 });
    }
    if (!Number.isFinite(price) || price <= 0) {
      return Response.json({ error: 'Enter a valid selling price.' }, { status: 400 });
    }
    if (originalPrice && price > originalPrice) {
      return Response.json({ error: 'Selling price cannot be higher than the original price.' }, { status: 400 });
    }
    if (description.length < 20) {
      return Response.json({ error: 'Describe the condition in at least 20 characters.' }, { status: 400 });
    }
    if (sellerName.length < 2) return Response.json({ error: 'Enter your name.' }, { status: 400 });
    if (!isEmail(sellerEmail)) return Response.json({ error: 'Enter a valid email address.' }, { status: 400 });
    if (!isPhone(sellerPhone)) return Response.json({ error: 'Enter a valid mobile number.' }, { status: 400 });

    const created = await base44.asServiceRole.entities.Book.create({
      title,
      author,
      category,
      book_type: 'used',
      listing_status: 'pending',
      condition,
      price,
      original_price: originalPrice,
      description,
      publisher: String(listing.publisher || ''),
      edition: String(listing.edition || ''),
      cover_url: String(listing.cover_url || ''),
      stock: 1,
      degree: String(listing.degree || ''),
      branch: String(listing.branch || ''),
      semester: String(listing.semester || ''),
      subject: String(listing.subject || ''),
      level: listing.level || 'Beginner',
      seller_name: sellerName,
      seller_email: sellerEmail,
      seller_phone: sellerPhone,
      featured: false,
    });

    return Response.json({ listing: created });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}