import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Image } from '@/components/ui/image';

export default function UserAvatar({ user, className = 'h-9 w-9', rounded = 'rounded-full' }) {
  const [url, setUrl] = useState('');
  const uri = user?.avatar_url || '';
  const name = user?.display_name || user?.full_name || user?.email || 'BookNest';
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  useEffect(() => {
    let active = true;
    if (!uri) {
      setUrl('');
      return () => {
        active = false;
      };
    }
    if (uri.startsWith('http')) {
      setUrl(uri);
      return () => {
        active = false;
      };
    }
    base44.integrations.Core.CreateFileSignedUrl({ file_uri: uri, expires_in: 3600 })
      .then((result) => {
        if (active) setUrl(result?.signed_url || '');
      })
      .catch(() => {
        if (active) setUrl('');
      });
    return () => {
      active = false;
    };
  }, [uri]);

  if (url) {
    return <Image src={url} alt={name} className={`${className} overflow-hidden ${rounded}`} />;
  }

  return (
    <span
      className={`grid place-items-center bg-primary text-[11px] font-bold text-white ${className} ${rounded}`}
    >
      {initials || 'BN'}
    </span>
  );
}