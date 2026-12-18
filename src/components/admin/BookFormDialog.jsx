import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import CoverUploader from '@/components/admin/CoverUploader';
import { CATEGORY_NAMES, CONDITIONS, LEVELS, SEMESTERS } from '@/lib/catalog';

const selectClass =
  'mt-1.5 h-10 w-full rounded-lg border border-input bg-white px-3 text-[13px] text-slate-700 outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10';

const BLANK = {
  title: '',
  author: '',
  category: 'Computer Science',
  book_type: 'new',
  price: '',
  original_price: '',
  stock: '10',
  condition: 'Good',
  description: '',
  cover_url: '',
  publisher: '',
  edition: '',
  semester: 'First',
  subject: '',
  level: 'Beginner',
  featured: false,
};

export default function BookFormDialog({ open, book, onClose, onSave, saving }) {
  const [form, setForm] = useState(() => ({ ...BLANK, ...(book || {}) }));
  const [key, setKey] = useState(book?.id || 'new');

  // Reset the form whenever a different book is opened.
  if ((book?.id || 'new') !== key) {
    setKey(book?.id || 'new');
    setForm({ ...BLANK, ...(book || {}) });
  }

  const set = (field) => (event) =>
    setForm((prev) => ({
      ...prev,
      [field]: event.target.type === 'checkbox' ? event.target.checked : event.target.value,
    }));

  const submit = (event) => {
    event.preventDefault();
    onSave({
      ...form,
      price: Number(form.price) || 0,
      original_price: Number(form.original_price) || null,
      stock: Number(form.stock) || 0,
    });
  };

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{book ? 'Edit book' : 'Add a book'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label className="text-[12px] text-slate-600">Cover photo</Label>
            <div className="mt-1.5 w-36">
              <CoverUploader
                book={form}
                onChange={(url) => setForm((prev) => ({ ...prev, cover_url: url }))}
              />
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Without a photo the book shows the BookNest cover design.
            </p>
          </div>
          <div className="sm:col-span-2">
            <Label className="text-[12px] text-slate-600">Title</Label>
            <Input value={form.title} onChange={set('title')} className="mt-1.5 h-10 rounded-lg" />
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Author</Label>
            <Input value={form.author} onChange={set('author')} className="mt-1.5 h-10 rounded-lg" />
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
            <Label className="text-[12px] text-slate-600">Type</Label>
            <select value={form.book_type} onChange={set('book_type')} className={selectClass}>
              <option value="new">New copy</option>
              <option value="used">Second-hand</option>
            </select>
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Condition</Label>
            <select value={form.condition || 'Good'} onChange={set('condition')} className={selectClass}>
              {CONDITIONS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Price (₹)</Label>
            <Input type="number" value={form.price} onChange={set('price')} className="mt-1.5 h-10 rounded-lg" />
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Original price (₹)</Label>
            <Input type="number" value={form.original_price || ''} onChange={set('original_price')} className="mt-1.5 h-10 rounded-lg" />
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Stock</Label>
            <Input type="number" value={form.stock} onChange={set('stock')} className="mt-1.5 h-10 rounded-lg" />
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Subject</Label>
            <Input value={form.subject || ''} onChange={set('subject')} className="mt-1.5 h-10 rounded-lg" />
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Semester</Label>
            <select value={form.semester || 'First'} onChange={set('semester')} className={selectClass}>
              {SEMESTERS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Level</Label>
            <select value={form.level || 'Beginner'} onChange={set('level')} className={selectClass}>
              {LEVELS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Publisher</Label>
            <Input value={form.publisher || ''} onChange={set('publisher')} className="mt-1.5 h-10 rounded-lg" />
          </div>
          <div>
            <Label className="text-[12px] text-slate-600">Edition</Label>
            <Input value={form.edition || ''} onChange={set('edition')} className="mt-1.5 h-10 rounded-lg" />
          </div>
          <div className="sm:col-span-2">
            <Label className="text-[12px] text-slate-600">Description</Label>
            <Textarea value={form.description || ''} onChange={set('description')} rows={3} className="mt-1.5 rounded-lg" />
          </div>
          <label className="flex items-center gap-2 text-[12.5px] text-slate-600 sm:col-span-2">
            <input type="checkbox" checked={Boolean(form.featured)} onChange={set('featured')} className="h-4 w-4 rounded border-border" />
            Show on the homepage featured shelf
          </label>

          <div className="mt-2 flex justify-end gap-2 sm:col-span-2">
            <Button type="button" variant="outline" onClick={onClose} className="rounded-full">
              Cancel
            </Button>
            <Button type="submit" disabled={saving} className="rounded-full bg-primary px-5 text-sm font-semibold">
              {saving ? 'Saving…' : 'Save book'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}