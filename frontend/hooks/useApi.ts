'use client';

import * as React from 'react';
import { api, ApiError } from '@/lib/api';

interface State<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Small data-fetching hook. Every screen gets loading, error and success
 * states from one place so no page can accidentally render a blank screen.
 */
export function useApi<T>(path: string | null, deps: unknown[] = []) {
  const [state, setState] = React.useState<State<T>>({ data: null, loading: !!path, error: null });
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    if (!path) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    const controller = new AbortController();
    let active = true;
    setState((s) => ({ ...s, loading: true, error: null }));

    api<T>(path, { signal: controller.signal })
      .then((data) => {
        if (active) setState({ data, loading: false, error: null });
      })
      .catch((err) => {
        if (!active || controller.signal.aborted) return;
        setState({
          data: null,
          loading: false,
          error: err instanceof ApiError ? err.message : 'Something went wrong.',
        });
      });

    return () => {
      active = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, reloadKey, ...deps]);

  const reload = React.useCallback(() => setReloadKey((k) => k + 1), []);

  return { ...state, reload };
}

/** For POST/PATCH actions: tracks pending state and surfaces field errors. */
export function useAction<TInput, TResult>(
  fn: (input: TInput) => Promise<TResult>
): {
  run: (input: TInput) => Promise<TResult | null>;
  pending: boolean;
  error: string | null;
  fieldErrors: Record<string, string>;
  reset: () => void;
} {
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  const run = React.useCallback(
    async (input: TInput) => {
      setPending(true);
      setError(null);
      setFieldErrors({});
      try {
        return await fn(input);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
          if (err.details?.length) {
            setFieldErrors(Object.fromEntries(err.details.map((d) => [d.field, d.message])));
          }
        } else {
          setError('Something went wrong. Please try again.');
        }
        return null;
      } finally {
        setPending(false);
      }
    },
    [fn]
  );

  const reset = React.useCallback(() => {
    setError(null);
    setFieldErrors({});
  }, []);

  return { run, pending, error, fieldErrors, reset };
}
