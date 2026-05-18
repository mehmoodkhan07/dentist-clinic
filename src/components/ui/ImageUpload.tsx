'use client';

import { useState, useRef } from 'react';
import { UploadCloud, Trash2, Image as ImageIcon, Loader2 } from 'lucide-react';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  className?: string;
}

export default function ImageUpload({ value, onChange, label, className = '' }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side validations
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG, JPG, WEBP, etc.)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size too large. Maximum size is 5MB.');
      return;
    }

    setError('');
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload image');
      }

      onChange(data.url);
    } catch (err: any) {
      console.error('Image Upload Error:', err);
      setError(err.message || 'Error uploading file. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = (e: React.MouseEvent) => {
    e.preventDefault();
    fileInputRef.current?.click();
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="font-sans text-xs font-semibold text-text-primary">{label}</label>}
      
      <div className="relative group rounded-2xl overflow-hidden bg-light-gray-bg/50 border border-card-border/80 hover:border-primary/50 transition-all duration-300">
        <input
          type="file"
          accept="image/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
          disabled={uploading}
        />

        {value ? (
          // Active preview state
          <div className="relative aspect-video sm:aspect-square md:aspect-video w-full rounded-2xl overflow-hidden flex items-center justify-center bg-zinc-900 border border-card-border">
            <img
              src={value}
              alt="Preview"
              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
              <button
                onClick={triggerFileInput}
                className="p-2.5 bg-white/90 text-text-primary hover:bg-white rounded-full hover:scale-110 shadow-lg transition-all duration-200 cursor-pointer"
                title="Change Image"
              >
                <UploadCloud size={16} />
              </button>
              <button
                onClick={handleRemove}
                className="p-2.5 bg-danger/90 text-white hover:bg-danger rounded-full hover:scale-110 shadow-lg transition-all duration-200 cursor-pointer"
                title="Remove Image"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ) : (
          // Empty upload trigger state
          <button
            onClick={triggerFileInput}
            disabled={uploading}
            className="w-full aspect-video sm:aspect-square md:aspect-video rounded-2xl flex flex-col items-center justify-center p-6 border-2 border-dashed border-card-border/60 hover:border-primary/50 bg-white/50 hover:bg-white/95 transition-all duration-300 cursor-pointer group"
          >
            {uploading ? (
              <div className="flex flex-col items-center gap-2.5">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <span className="text-[11px] font-bold text-primary uppercase tracking-widest animate-pulse">Uploading file...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <UploadCloud size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs text-text-primary mt-1">Upload premium image</span>
                  <span className="text-[10px] text-text-secondary mt-0.5">Drag & Drop or Click to browse (Max 5MB)</span>
                </div>
              </div>
            )}
          </button>
        )}
      </div>

      {error && <span className="text-[10px] font-bold text-danger leading-none mt-1">{error}</span>}
    </div>
  );
}
