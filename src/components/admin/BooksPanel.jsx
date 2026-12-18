import { useMemo, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import BookFormDialog from '@/components/admin/BookFormDialog';
import { rupees } from '@/lib/format';

export default function BooksPanel({ books, onSave, onDelete }) {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return books.slice(0, 80);
    return books
      .filter((book) =>
        [book.title, book.author, book.category].filter(Boolean).some((value) =>
          String(value).toLowerCase().includes(term)
        )
      )
      .slice(0, 80);
  }, [books, search]);

  const openNew = () => {
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (book) => {
    setEditing(book);
    setOpen(true);
  };

  const save = async (book) => {
    setSaving(true);
    try {
      await onSave(book);
      setOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-primary">Book management</h2>
          <p className="text-[11.5px] text-muted-foreground">
            Add, edit, reprice or remove any title in the catalogue.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search catalogue"
            className="h-9 w-44 rounded-full text-[12px]"
          />
          <Button onClick={openNew} className="h-9 rounded-full bg-primary px-4 text-[12px] font-semibold">
            <Plus className="mr-1.5 h-3.5 w-3.5" /> Add book
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-[12.5px]">
          <thead>
            <tr className="border-b border-border/70 text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
              <th className="pb-2 font-medium">Title</th>
              <th className="pb-2 font-medium">Category</th>
              <th className="pb-2 font-medium">Type</th>
              <th className="pb-2 font-medium">Price</th>
              <th className="pb-2 font-medium">Stock</th>
              <th className="pb-2 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((book) => (
              <tr key={book.id} className="border-b border-border/40 last:border-0">
                <td className="py-2.5 pr-3">
                  <p className="font-medium leading-snug text-primary">{book.title}</p>
                  <p className="text-[11px] text-muted-foreground">{book.author}</p>
                </td>
                <td className="py-2.5 pr-3 text-slate-600">{book.category}</td>
                <td className="py-2.5 pr-3 text-slate-600 capitalize">{book.book_type}</td>
                <td className="py-2.5 pr-3 font-semibold text-primary">{rupees(book.price)}</td>
                <td className={`py-2.5 pr-3 ${Number(book.stock) > 0 ? 'text-slate-600' : 'text-red-600'}`}>
                  {book.stock}
                </td>
                <td className="py-2.5">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(book)}
                      aria-label={`Edit ${book.title}`}
                      className="rounded-full p-1.5 text-slate-400 hover:bg-primary/5 hover:text-primary"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete "${book.title}" from the catalogue?`)) onDelete(book.id);
                      }}
                      aria-label={`Delete ${book.title}`}
                      className="rounded-full p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {visible.length === 0 && (
          <p className="py-8 text-center text-[12.5px] text-muted-foreground">No books match that search.</p>
        )}
      </div>

      <BookFormDialog
        open={open}
        book={editing}
        saving={saving}
        onClose={() => setOpen(false)}
        onSave={save}
      />
    </div>
  );
}