import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ImagePlus, Loader2, ShieldCheck } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CATEGORY_NAMES, CONDITIONS, LEVELS, SEMESTERS } from '@/lib/catalog';
import { readProfile } from '@/lib/profile';
import { rupees, savingsLabel } from '@/lib/format';

const selectClass =
  'mt-1.5 h-11 w-full rounded-xl border border-input bg-white px-3 text-[13px] text-slate-700 outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10';

const EMPTY = {
  title: '',
  author: '',
  category: 'Computer Science',
  original_price: '',
  price: '',
  condition: 'Good',
  description: '',
  publisher: '',
  edition: '',
  semester: 'First',
  subject: '',
  level: 'Beginner',
  cover_url: '',
  seller_name: '',
  seller_email: '',
  seller_phone: '',
};

export default function SellBook() {
  const profile = readProfile();
  const [form, setForm] = useState({
    ...EMPTY,
    seller_name: profile.name || '',
    seller_email: profile.email || '',
    seller_phone: profile.phone || '',
  });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const set = (key) => (event) => {
    setError('');
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      setForm((prev) => ({ ...prev, cover_url: file_url }));
    } catch (err) {
      setError(err?.message || 'Could not upload that photo.');
    } finally {
      setUploading(false);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const response = await base44.functions.invoke('submitListing', {
        listing: { ...form, original_price: Number(form.original_price) || null, price: Number(form.price) || 0 },
      });
      if (response.data?.error) {
        setError(response.data.error);
        return;
      }
      setSubmitted(response.data.listing);
    } catch (err) {
      setError(err?.response?.data?.error || 'Could not submit your listing.');
    } finally {
      setSubmitting(false);
    }
  };

  const discount = savingsLabel({ price: Number(form.price) || 0, original_price: Number(form.original_price) || 0 });

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
          <h1 className="mt-4 text-2xl font-extrabold">Listing submitted for review</h1>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            <strong className="text-primary">{submitted.title}</strong> is now pending admin
            approval. Once approved it appears on the Used Books page and buyers can order it.
          </p>
          <div className="mt-5 rounded-xl bg-background px-4 py-3 text-left text-[12.5px] text-slate-600">
            <p className="flex justify-between"><span>Selling price</span><span className="font-semibold text-primary">{rupees(submitted.price)}</span></p>
            <p className="mt-1 flex justify-between"><span>Condition</span><span className="font-semibold text-primary">{submitted.condition}</span></p>
            <p className="mt-1 flex justify-between"><span>Status</span><span className="font-semibold text-amber-700">Pending approval</span></p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white">
              See it in my dashboard
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setForm({ ...EMPTY, seller_name: form.seller_name, seller_email: form.seller_email, seller_phone: form.seller_phone });
              }}
              className="rounded-full border border-primary/20 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
            >
              List another book
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Sell your book"
        title="Turn a finished subject into cash"
        description="Add the details and an honest description of the condition. Every listing is reviewed by the BookNest team before it becomes public."
      >
        <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-2 text-[11.5px] font-semibold text-emerald-700">
          <ShieldCheck className="h-4 w-4" /> Admin approval required
        </div>
      </PageHeader>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-5">
            <section className="rounded-2xl border border-border/70 bg-white p-5">
              <h2 className="text-sm font-bold text-primary">Book details</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="title" className="text-[12px] text-slate-600">Book title</Label>
                  <Input id="title" value={form.title} onChange={set('title')} className="mt-1.5 h-11 rounded-xl" placeholder="Computer Networks" />
                </div>
                <div>
                  <Label htmlFor="author" className="text-[12px] text-slate-600">Author</Label>
                  <Input id="author" value={form.author} onChange={set('author')} className="mt-1.5 h-11 rounded-xl" placeholder="Andrew S. Tanenbaum" />
                </div>
                <div>
                  <Label className="text-[12px] text-slate-600">Category</Label>
                  <select value={form.category} onChange={set('category')} className={selectClass}>
                    {CATEGORY_NAMES.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="original" className="text-[12px] text-slate-600">Original price (₹)</Label>
                  <Input id="original" type="number" min="0" value={form.original_price} onChange={set('original_price')} className="mt-1.5 h-11 rounded-xl" placeholder="1099" />
                </div>
                <div>
                  <Label htmlFor="price" className="text-[12px] text-slate-600">Your selling price (₹)</Label>
                  <Input id="price" type="number" min="1" value={form.price} onChange={set('price')} className="mt-1.5 h-11 rounded-xl" placeholder="520" />
                </div>
                <div>
                  <Label className="text-[12px] text-slate-600">Condition</Label>
                  <select value={form.condition} onChange={set('condition')} className={selectClass}>
                    {CONDITIONS.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="subject" className="text-[12px] text-slate-600">Subject (helps the AI finder)</Label>
                  <Input id="subject" value={form.subject} onChange={set('subject')} className="mt-1.5 h-11 rounded-xl" placeholder="Computer Networks" />
                </div>
                <div>
                  <Label className="text-[12px] text-slate-600">Semester</Label>
                  <select value={form.semester} onChange={set('semester')} className={selectClass}>
                    {SEMESTERS.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label className="text-[12px] text-slate-600">Level</Label>
                  <select value={form.level} onChange={set('level')} className={selectClass}>
                    {LEVELS.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="description" className="text-[12px] text-slate-600">Description and condition notes</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    value={form.description}
                    onChange={set('description')}
                    className="mt-1.5 rounded-xl"
                    placeholder="Used for one semester. Highlighting in the first two chapters, binding is tight, no missing pages."
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-border/70 bg-white p-5">
              <h2 className="text-sm font-bold text-primary">Seller information</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div>
                  <Label htmlFor="seller-name" className="text-[12px] text-slate-600">Your name</Label>
                  <Input id="seller-name" value={form.seller_name} onChange={set('seller_name')} className="mt-1.5 h-11 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="seller-email" className="text-[12px] text-slate-600">Email</Label>
                  <Input id="seller-email" type="email" value={form.seller_email} onChange={set('seller_email')} className="mt-1.5 h-11 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="seller-phone" className="text-[12px] text-slate-600">Mobile</Label>
                  <Input id="seller-phone" value={form.seller_phone} onChange={set('seller_phone')} className="mt-1.5 h-11 rounded-xl" />
                </div>
              </div>
            </section>
          </div>

          <aside className="h-fit space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-border/70 bg-white p-5">
              <h2 className="text-sm font-bold text-primary">Photograph of the copy</h2>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                One clear photo. Uploaded publicly — anyone with the link can open it.
              </p>

              <label className="mt-3 flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-background text-center">
                <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
                {uploading ? (
                  <span className="flex items-center gap-2 text-[12px] text-slate-500">
                    <Loader2 className="h-4 w-4 animate-spin" /> Uploading…
                  </span>
                ) : form.cover_url ? (
                  <Image src={form.cover_url} alt="Photo of the book for sale" className="h-full w-full object-cover" />
                ) : (
                  <span className="flex flex-col items-center gap-1.5 px-4 text-[12px] text-slate-500">
                    <ImagePlus className="h-6 w-6 text-slate-400" />
                    Tap to upload a photo
                  </span>
                )}
              </label>

              {discount > 0 && (
                <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-[11.5px] text-emerald-800">
                  Buyers save {discount}% compared with the original price.
                </p>
              )}

              {error && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-[12px] text-red-700">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={submitting || uploading}
                className="mt-4 h-11 w-full rounded-full bg-primary text-sm font-semibold hover:bg-primary/90"
              >
                {submitting ? 'Submitting…' : 'Submit listing for approval'}
              </Button>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                You can track the approval status in your dashboard.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}