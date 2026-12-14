import { API_BASE_URL, getToken, ApiError } from './api';

export interface UploadedFile {
  url: string;
  fileType: 'image' | 'video' | 'other';
  sizeBytes: number;
  originalName: string;
}

/**
 * Uploads one file through the existing POST /api/uploads endpoint and returns
 * the public URL the API stores it at.
 *
 * Shared by content submission, the profile photo and Proof of Work screenshots
 * so there is one upload path rather than three.
 */
export async function uploadFile(file: File): Promise<UploadedFile> {
  const body = new FormData();
  body.append('file', file);

  const token = getToken();
  const response = await fetch(`${API_BASE_URL}/api/uploads`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    credentials: 'include',
    body,
  }).catch(() => {
    throw new ApiError(0, 'We could not reach the server.', 'NETWORK');
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.success === false) {
    throw new ApiError(
      response.status,
      payload.error?.message ?? 'We could not upload that file.',
      payload.error?.code
    );
  }

  return payload.data as UploadedFile;
}
