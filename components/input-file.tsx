'use client';

import { Upload, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface InputFileProps {
  name: string;
  defaultValue?: string;
  onChange?: (file: File | null) => void;
  variant?: 'cover' | 'avatar';
  disabled?: boolean;
}

const MAX_SIZE = 2 * 1024 * 1024;

export default function InputFile({
  defaultValue,
  onChange,
  variant = 'cover',
  disabled,
}: InputFileProps) {
  const isAvatar = variant === 'avatar';
  const [preview, setPreview] = useState<string | null>(defaultValue ?? null);
  const [fileName, setFileName] = useState('');

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      if (!file) return;

      const previewUrl = URL.createObjectURL(file);

      setPreview(previewUrl);
      setFileName(file.name);

      onChange?.(file);
    },
    [onChange],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    disabled,
    maxSize: MAX_SIZE,
    accept: { 'image/jpeg': [], 'image/png': [], 'image/webp': [] },
    onDrop,
    onDropRejected: () => toast.error('Format JPG/PNG/WebP, maksimal 2 MB'),
  });

  useEffect(() => {
    return () => {
      if (preview?.startsWith('blob:')) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (preview?.startsWith('blob:')) {
      URL.revokeObjectURL(preview);
    }

    setPreview(null);
    setFileName('');

    onChange?.(null);
  };

  // ------avatar: lingkaran----------//

  if (isAvatar) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-lg shadow-sm border py-2">
        <div className="relative shrink-0 ">
          <div
            {...getRootProps()}
            className={cn(
              'relative size-32 cursor-pointer overflow-hidden rounded-full border-2 border-dashed bg-slate-50 transition-colors hover:bg-slate-100',
              isDragActive
                ? 'border-primary bg-primary/5'
                : 'border-muted-foreground/30',
              disabled && 'pointer-events-none opacity-60',
            )}
          >
            <input {...getInputProps()} />
            {preview ? (
              <Image
                src={preview}
                alt="Foto profil"
                loading="eager"
                fill
                sizes="120px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-1 text-muted-foreground">
                <Upload className="h-6 w-6" />
                <span className="text-[11px]">Unggah foto</span>
              </div>
            )}
          </div>

          <p className="text-xs text-muted-foreground">
            Klik atau seret gambar.
          </p>

          {preview && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              disabled={disabled}
              className="absolute top-0 -right-24 z-10 flex size-7 items-center justify-center rounded-full border border-gray-400 bg-white text-destructive shadow-sm transition-colors hover:bg-red-50 disabled:opacity-50"
            >
              <Trash2 size={14} />
            </Button>
          )}
        </div>
      </div>
    );
  }
  // -----------cover:tampilan lama----------//

  return (
    <div
      {...getRootProps()}
      className={cn(
        'relative min-h-40 cursor-pointer overflow-hidden rounded-lg border-2 border-dashed bg-slate-50 transition-colors hover:bg-slate-100',
        isDragActive
          ? 'border-primary bg-primary/5'
          : 'border-muted-foreground/20',
      )}
    >
      <input {...getInputProps()} />

      {preview ? (
        <>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            onClick={handleRemove}
            className="absolute top-2 right-2 z-20"
          >
            <Trash2 size={16} />
          </Button>

          <div className="h-48 w-full flex items-center justify-center">
            <Image
              width={140}
              height={100}
              src={preview}
              alt="preview"
              className="object-cover aspect-square rounded-xs"
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1 text-xs text-white truncate">
            {fileName || 'Current Image'}
          </div>
        </>
      ) : (
        <div className="flex h-full min-h-40 flex-col items-center justify-center gap-2 p-4">
          <Upload className="h-8 w-8 text-muted-foreground" />

          <p className="text-sm text-center text-muted-foreground">
            {isDragActive
              ? 'Drop image here'
              : 'Drag & drop image or click to upload'}
          </p>
        </div>
      )}
    </div>
  );
}
