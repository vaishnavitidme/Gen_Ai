import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const norm = (value) => String(value || '').toLowerCase().trim();
const words = (value) =>
  norm(value)
    .split(/[^a-z0-9+#.]+/)
    .filter((word) => word.length > 2);

const STOP = new Set(['and', 'the', 'for', 'with', 'from', 'introduction', 'science']);

function rupees(value) {
  return `₹${Math.round(Number(value) || 0).toLocaleString('en-IN')}`;
}

// How strongly does this book belong to the subject the student typed?
function relevance(book, query) {
  const subject = norm(query.subject);
  const subjectWords = words(query.subject).filter((w) => !STOP.has(w));
  const bookSubject = norm(book.subject);
  const title = norm(book.title);
  const description = norm(book.description);
  const category = norm(book.category);

  let score = 0;

  if (bookSubject && bookSubject === subject) score += 3;
  else if (bookSubject && (bookSubject.includes(subject) || subject.includes(bookSubject))) score += 2.2;

  let hits = 0;
  subjectWords.forEach((word) => {
    if (bookSubject.includes(word)) hits += 1;
    else if (title.includes(word)) hits += 0.8;
    else if (description.includes(word)) hits += 0.4;
  });
  score += Math.min(3, hits);

  if (subjectWords.some((word) => category.includes(word) || word.includes(category))) score += 1.5;

  return score;
}

function fitScore(book, query) {
  let score = 0;
  if (query.branch && norm(book.branch) === norm(query.branch)) score += 1.3;
  if (query.semester && norm(book.semester) === norm(query.semester)) score += 0.9;
  if (query.level && norm(book.level) === norm(query.level)) score += 1.2;
  if (query.preference && query.preference !== 'any' && norm(book.book_type) === norm(query.preference)) score += 2.4;
  if (query.budget) {
    if (Number(book.price) <= Number(query.budget)) score += 2;
    else score -= 1.2;
  }
  if (book.featured) score += 0.4;
  return score;
}

function fallbackReason(book, query) {
  const facts = [];
  if (book.subject) facts.push(book.subject);
  if (book.semester) facts.push(`semester ${book.semester}`);
  if (book.level) facts.push(`${norm(book.level)} level`);
  const budgetNote =
    query.budget && Number(book.price) <= Number(query.budget)
      ? ` and inside your ${rupees(query.budget)} budget`
      : '';
  const kind =
    book.book_type === 'used' ? `Second-hand copy (${book.condition || 'used'})` : 'New copy';
  return `${kind}${facts.length ? ` matched to ${facts.join(' · ')}` : ' from the BookNest catalogue'}, priced at ${rupees(book.price)}${budgetNote}.`;
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    const query = {
      degree: String(body.degree || '').trim(),
      branch: String(body.branch || '').trim(),
      semester: String(body.semester || '').trim(),
      subject: String(body.subject || '').trim(),
      level: String(body.level || '').trim(),
      budget: Number(body.budget) || 0,
      preference: String(body.preference || 'any').trim(),
    };

    if (!query.subject) {
      return Response.json({ error: 'Enter the subject you are studying.' }, { status: 400 });
    }

    const result = await base44.asServiceRole.entities.Book.filter(
      { listing_status: 'approved' },
      { limit: 400 }
    );
    const books = (Array.isArray(result) ? result : result.items || []).filter(
      (book) => Number(book.stock) > 0
    );

    const scored = books.map((book) => {
      const rel = relevance(book, query);
      return { book, rel, score: rel * 2 + fitScore(book, query) };
    });

    scored.sort((a, b) => b.score - a.score);

    const pick = [];
    const seen = new Set();
    const add = (entry) => {
      const key = `${norm(entry.book.title)}|${entry.book.book_type}`;
      if (seen.has(key)) return;
      seen.add(key);
      pick.push(entry);
    };

    scored.filter((entry) => entry.rel >= 3).forEach((entry) => {
      if (pick.length < 4) add(entry);
    });
    if (pick.length < 3) {
      scored.filter((entry) => entry.rel >= 1.5).forEach((entry) => {
        if (pick.length < 3) add(entry);
      });
    }

    if (!pick.length) {
      return Response.json({
        mode: 'demo',
        recommendations: [],
        message:
          'No catalogue title matches that subject yet. Try a broader keyword such as "Mathematics" or "Programming", or browse the shelves.',
      });
    }

    const candidates = pick.map(({ book }) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      category: book.category,
      type: book.book_type,
      condition: book.condition || null,
      price: book.price,
      subject: book.subject || null,
      branch: book.branch || null,
      semester: book.semester || null,
      level: book.level || null,
      stock: book.stock,
    }));

    let mode = 'demo';
    let reasons = {};

    try {
      const prompt = [
        'You are the BookNest study advisor for Indian engineering students.',
        'Student profile:',
        JSON.stringify(query),
        '',
        'Candidate books that exist in the BookNest catalogue:',
        JSON.stringify(candidates),
        '',
        'For every candidate, write one recommendation reason of at most 28 words.',
        'Use ONLY the facts given about that book and the student profile (subject, semester, level, price, budget, new or second-hand).',
        'Never mention a book outside the candidate list. Never invent a price, rating, publisher, author or stock number.',
        'If the candidate is a related subject rather than an exact match, say so honestly.',
        'Speak directly to the student, warm and practical.',
      ].join('\n');

      const llm = await base44.asServiceRole.integrations.Core.InvokeLLM({
        prompt,
        response_json_schema: {
          type: 'object',
          properties: {
            reasons: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  reason: { type: 'string' },
                },
                required: ['id', 'reason'],
              },
            },
          },
          required: ['reasons'],
        },
      });

      const list = Array.isArray(llm?.reasons) ? llm.reasons : [];
      const mapped = {};
      list.forEach((item) => {
        if (item && item.id && item.reason) mapped[item.id] = String(item.reason).slice(0, 320);
      });
      if (Object.keys(mapped).length >= 1) {
        reasons = mapped;
        mode = 'ai';
      }
    } catch (error) {
      reasons = {};
      mode = 'demo';
    }

    const recommendations = pick.map(({ book }) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      category: book.category,
      price: book.price,
      original_price: book.original_price || null,
      book_type: book.book_type,
      condition: book.condition || null,
      cover_url: book.cover_url || '',
      stock: book.stock,
      level: book.level || null,
      subject: book.subject || null,
      semester: book.semester || null,
      branch: book.branch || null,
      reason: reasons[book.id] || fallbackReason(book, query),
    }));

    return Response.json({ mode, recommendations, message: '' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}