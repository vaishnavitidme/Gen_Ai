import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    const bookId = String(body.book_id || '').trim();
    const name = String(body.name || '').trim();
    const rating = Number(body.rating);
    const comment = String(body.comment || '').trim();

    if (!bookId) return Response.json({ error: 'Choose a book to review.' }, { status: 400 });
    if (name.length < 2) return Response.json({ error: 'Enter your name.' }, { status: 400 });
    if (name.length > 60) return Response.json({ error: 'Keep your name under 60 characters.' }, { status: 400 });
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return Response.json({ error: 'Choose a star rating from 1 to 5.' }, { status: 400 });
    }
    if (comment.length < 10) return Response.json({ error: 'Write at least 10 characters of feedback.' }, { status: 400 });
    if (comment.length > 800) return Response.json({ error: 'Keep your feedback under 800 characters.' }, { status: 400 });

    const book = await base44.asServiceRole.entities.Book.get(bookId).catch((error) =>
      error.status === 404 ? null : Promise.reject(error)
    );
    if (!book || book.listing_status !== 'approved') {
      return Response.json({ error: 'This book is not available for reviews.' }, { status: 404 });
    }

    const review = await base44.asServiceRole.entities.Review.create({
      book_id: book.id,
      book_title: book.title,
      reviewer_name: name,
      rating,
      comment,
    });

    return Response.json({ review });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}