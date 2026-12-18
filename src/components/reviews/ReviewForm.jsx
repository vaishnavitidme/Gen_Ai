import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import StarRating from './StarRating';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ReviewForm({ book, onSubmitted }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');

    if (!rating) {
      setError('Choose a star rating.');
      return;
    }

    setBusy(true);
    try {
      const response = await base44.functions.invoke('submitReview', {
        book_id: book.id,
        name,
        rating,
        comment,
      });

      if (response.data?.error) {
        setError(response.data.error);
        return;
      }

      setName('');
      setRating(0);
      setComment('');
      onSubmitted(response.data.review);
    } catch (err) {
      setError(err?.response?.data?.error || 'Your review could not be posted. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-border/70 bg-white p-5 lg:sticky lg:top-24"
    >
      <h3 className="text-sm font-bold text-primary">Write a review</h3>
      <p className="mt-1 text-[12px] text-muted-foreground">
        Used this book for a course? Help other students decide.
      </p>

      <div className="mt-4 space-y-3.5">
        <div>
          <Label className="text-[12px] font-medium text-slate-500">Your rating</Label>
          <div className="mt-1.5">
            <StarRating value={rating} onChange={setRating} size="lg" />
          </div>
        </div>

        <div>
          <Label htmlFor="reviewer-name" className="text-[12px] font-medium text-slate-500">
            Your name
          </Label>
          <Input
            id="reviewer-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={60}
            placeholder="e.g. Ananya S."
            className="mt-1.5 h-10 rounded-xl bg-white"
          />
        </div>

        <div>
          <Label htmlFor="review-comment" className="text-[12px] font-medium text-slate-500">
            Your feedback
          </Label>
          <Textarea
            id="review-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            rows={4}
            maxLength={800}
            placeholder="How clear was the content, and how useful was it for your syllabus?"
            className="mt-1.5 rounded-xl bg-white text-[13px]"
          />
          <p className="mt-1 text-right text-[10.5px] text-slate-400">{comment.length}/800</p>
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-[12px] text-red-700">{error}</p>
        )}

        <Button
          type="submit"
          disabled={busy}
          className="h-10 w-full rounded-full bg-primary text-sm font-semibold hover:bg-primary/90"
        >
          {busy ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Send className="mr-2 h-4 w-4" />
          )}
          {busy ? 'Posting...' : 'Post review'}
        </Button>

        <p className="text-[10.5px] text-slate-400">Reviews are public and appear instantly.</p>
      </div>
    </form>
  );
}