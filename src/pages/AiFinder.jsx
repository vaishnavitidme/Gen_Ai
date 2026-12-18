import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, RotateCcw, Sparkles, Wand2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import RecommendationCard from '@/components/ai/RecommendationCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BRANCHES, DEGREES, LEVELS, SEMESTERS } from '@/lib/catalog';

const PREFERENCES = [
  { key: 'any', label: 'Either is fine' },
  { key: 'new', label: 'New copy only' },
  { key: 'used', label: 'Second-hand only' },
];

const INITIAL = {
  degree: 'B.Tech',
  branch: 'Artificial Intelligence and Data Science',
  semester: 'First',
  subject: '',
  level: 'Beginner',
  budget: '700',
  preference: 'any',
};

const selectClass =
  'mt-1.5 h-11 w-full rounded-xl border border-input bg-white px-3 text-[13px] text-slate-700 outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10';

export default function AiFinder() {
  const [form, setForm] = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (form.subject.trim().length < 2) {
      setError('Enter the subject you are studying — for example "Python Programming".');
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      const response = await base44.functions.invoke('aiBookFinder', {
        ...form,
        budget: Number(form.budget) || 0,
      });
      if (response.data?.error) {
        setError(response.data.error);
      } else {
        setResult(response.data);
      }
    } catch (err) {
      setError(err?.response?.data?.error || 'The book finder could not run. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="AI book finder"
        title="Tell us your syllabus. We will find the book."
        description="Every recommendation comes from the live BookNest catalogue — never an invented title. Prices, stock and conditions are the real records."
      />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <form onSubmit={submit} className="h-fit rounded-2xl border border-border/70 bg-white p-5">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-amber-700">
                <Wand2 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-primary">Your study profile</h2>
                <p className="text-[11px] text-muted-foreground">Seven quick fields.</p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <Label className="text-[12px] text-slate-600">Degree</Label>
                <select value={form.degree} onChange={set('degree')} className={selectClass}>
                  {DEGREES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label className="text-[12px] text-slate-600">Branch</Label>
                <select value={form.branch} onChange={set('branch')} className={selectClass}>
                  {BRANCHES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label className="text-[12px] text-slate-600">Semester</Label>
                <select value={form.semester} onChange={set('semester')} className={selectClass}>
                  {SEMESTERS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="subject" className="text-[12px] text-slate-600">Subject</Label>
                <Input
                  id="subject"
                  value={form.subject}
                  onChange={set('subject')}
                  placeholder="Python Programming"
                  className="mt-1.5 h-11 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-[12px] text-slate-600">Level</Label>
                  <select value={form.level} onChange={set('level')} className={selectClass}>
                    {LEVELS.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="budget" className="text-[12px] text-slate-600">Budget (₹)</Label>
                  <Input
                    id="budget"
                    type="number"
                    min="0"
                    value={form.budget}
                    onChange={set('budget')}
                    className="mt-1.5 h-11 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <Label className="text-[12px] text-slate-600">New or second-hand</Label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {PREFERENCES.map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, preference: option.key }))}
                      className={`rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition ${
                        form.preference === option.key
                          ? 'border-primary bg-primary text-white'
                          : 'border-border text-slate-600 hover:border-primary/30'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-[12px] text-red-700">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="mt-4 h-11 w-full rounded-full bg-primary text-sm font-semibold hover:bg-primary/90"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              {loading ? 'Matching catalogue…' : 'Find my books'}
            </Button>

            <button
              type="button"
              onClick={() => {
                setForm(INITIAL);
                setResult(null);
                setError('');
              }}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-[11.5px] font-medium text-slate-500 hover:text-primary"
            >
              <RotateCcw className="h-3 w-3" /> Start over
            </button>
          </form>

          <div>
            {loading && (
              <div className="space-y-3">
                {[0, 1, 2].map((row) => (
                  <div key={row} className="h-40 animate-pulse rounded-2xl bg-white" />
                ))}
              </div>
            )}

            {!loading && !result && (
              <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-amber-700">
                  <Sparkles className="h-6 w-6" />
                </span>
                <p className="mt-4 text-sm font-semibold text-primary">Your recommendations appear here</p>
                <p className="mx-auto mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
                  Example: B.Tech · Artificial Intelligence and Data Science · Semester First ·
                  Python Programming · Beginner · ₹700 — then press “Find my books”.
                </p>
              </div>
            )}

            {!loading && result && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold">
                    {result.recommendations.length > 0
                      ? `${result.recommendations.length} books matched`
                      : 'No matches'}
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] ${
                      result.mode === 'ai'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {result.mode === 'ai' ? 'AI matched' : 'Demo AI · rule-based'}
                  </span>
                </div>

                {result.mode !== 'ai' && result.recommendations.length > 0 && (
                  <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-[11.5px] text-amber-800">
                    The AI writer was unavailable, so these matches use BookNest’s rule-based demo
                    scoring. The books, prices and stock are still real catalogue records.
                  </p>
                )}

                {result.message && (
                  <p className="mt-3 rounded-xl bg-white px-4 py-6 text-center text-[13px] text-muted-foreground">
                    {result.message}{' '}
                    <Link to="/new-books" className="font-semibold text-primary underline">
                      Browse all books
                    </Link>
                  </p>
                )}

                <div className="mt-4 space-y-3">
                  {result.recommendations.map((book) => (
                    <RecommendationCard key={book.id} book={book} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}