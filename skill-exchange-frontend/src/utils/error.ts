import axios from 'axios';
import type { ApiError } from '../api/types';

/** Turns any thrown error into a readable message for the UI. */
export function errorMessage(e: unknown): string {
  if (axios.isAxiosError(e)) {
    if (!e.response) {
      return 'Cannot reach the server. Is the backend running on http://localhost:8080 ?';
    }
    const data = e.response.data as Partial<ApiError> | undefined;
    if (data?.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
      return Object.values(data.fieldErrors).join(', ');
    }
    if (data?.message) return data.message;
    return `Request failed (${e.response.status})`;
  }
  return e instanceof Error ? e.message : 'Something went wrong';
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString();
}

export function formatRating(avg: number, count: number): string {
  return count === 0 ? 'No reviews yet' : `${avg.toFixed(1)} (${count})`;
}
