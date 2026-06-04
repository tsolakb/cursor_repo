import { useState } from 'react';
import { api, ApiError } from '../lib/api';

interface Props {
  bannerUrl: string;
  onBannerUrlChange: (url: string) => void;
}

export function BannerUpload({ bannerUrl, onBannerUrlChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | null) {
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const { bannerUrl: url } = await api.uploadBanner(file);
      onBannerUrlChange(url);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-slate-300">
        Event banner <span className="text-rose-400">*</span>
      </label>
      {bannerUrl && (
        <div className="aspect-video max-w-md overflow-hidden rounded-xl border border-slate-700">
          <img src={bannerUrl} alt="Banner preview" className="h-full w-full object-cover" />
        </div>
      )}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        disabled={uploading}
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        className="block w-full text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-rose-500 file:px-4 file:py-2 file:text-white"
      />
      {uploading && <p className="text-sm text-slate-400">Uploading…</p>}
      <p className="text-xs text-slate-500">Or paste an HTTPS image URL:</p>
      <input
        type="url"
        value={bannerUrl}
        onChange={(e) => onBannerUrlChange(e.target.value)}
        placeholder="https://example.com/banner.jpg"
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
