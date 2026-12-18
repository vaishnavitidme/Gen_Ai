import { useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import BookCover from '@/components/BookCover';
import { Button } from '@/components/ui/button';

export default function CoverUploader({ book, onChange }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('Please choose an image under 5 MB.');
      return;
    }

    setBusy(true);
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      await onChange(file_url);
    } catch (err) {
      setError('That image could not be uploaded.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-border/70 bg-slate-50">
        <BookCover book={book} />
      </div>

      <input ref={inputRef} type="file" accept="image/*" onChange={upload} className="hidden" />

      <div className="mt-2 flex items-center gap-1.5">
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="h-8 flex-1 rounded-full border-border text-[11.5px] text-primary"
        >
          {busy ? (
            <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
          ) : (
            <ImagePlus className="mr-1.5 h-3.5 w-3.5" />
          )}
          {busy ? 'Uploading…' : book?.cover_url ? 'Replace photo' : 'Upload photo'}
        </Button>
        {book?.cover_url && !busy && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label={`Remove photo of ${book?.title || 'book'}`}
            className="rounded-full p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {error && <p className="mt-1.5 text-[11px] text-red-600">{error}</p>}
    </div>
  );
}