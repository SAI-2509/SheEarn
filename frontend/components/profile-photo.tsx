'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { Camera, Trash2 } from 'lucide-react';
import { Avatar, Button, Label } from './ui';
import { uploadFile } from '@/lib/upload';
import { mediaUrl, ApiError } from '@/lib/api';
import { useI18n } from '@/lib/i18n';

/**
 * Profile photo control.
 *
 * Uploads through the existing /api/uploads endpoint and hands the returned URL
 * back to the parent form, which persists it on the profile like any other
 * field. Nothing new is stored client-side.
 */
export function ProfilePhotoField({
  name,
  value,
  onChange,
  disabled,
}: {
  name?: string;
  /** Current profileImage URL, or empty. */
  value: string;
  onChange: (url: string) => void;
  disabled?: boolean;
}) {
  const { t } = useI18n();
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  async function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const uploaded = await uploadFile(file);
      onChange(uploaded.url);
      toast.success(t('profile.photo.updated'));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t('state.error.generic'));
    } finally {
      setUploading(false);
      // Allow re-selecting the same file after a failure.
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function remove() {
    onChange('');
    toast.success(t('profile.photo.removed'));
  }

  return (
    <div>
      <Label htmlFor="profile-photo">{t('profile.photo')}</Label>

      <div className="flex flex-wrap items-center gap-4">
        <Avatar name={name} src={value ? mediaUrl(value) : undefined} size="xl" />

        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={disabled || uploading}
              onClick={() => inputRef.current?.click()}
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              {uploading
                ? t('common.uploading')
                : value
                  ? t('profile.photo.change')
                  : t('profile.photo.upload')}
            </Button>

            {value && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={remove}
                disabled={disabled || uploading}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                {t('profile.photo.remove')}
              </Button>
            )}
          </div>

          <p className="mt-2 max-w-sm text-sm text-ink-muted">{t('profile.photo.hint')}</p>
          {error && (
            <p role="alert" className="mt-1.5 text-sm text-primary">
              {error}
            </p>
          )}
        </div>
      </div>

      <input
        ref={inputRef}
        id="profile-photo"
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={onFileChange}
        disabled={disabled || uploading}
      />
    </div>
  );
}
