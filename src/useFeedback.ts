import { useCallback, useState } from 'react';
import type { BugSplatOptions, BugSplatResponse } from 'bugsplat';
import { getBugSplat } from './appScope';

/**
 * Hook for submitting user feedback to BugSplat.
 *
 * `postFeedback` takes the group to file the feedback under, such as "Bug", "Friction",
 * "Configuration" or "Idea". Put the specifics of one report in `options.description`.
 *
 * @returns Object with `postFeedback` function and `loading`/`response`/`error` state
 *
 * @example
 * const { postFeedback, loading, error } = useFeedback();
 * await postFeedback('Bug', { description: 'Nothing happens when I tap the login button' });
 */
export function useFeedback() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<BugSplatResponse | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const postFeedback = useCallback(
    async (group: string, options?: BugSplatOptions) => {
      const client = getBugSplat();
      if (!client) {
        const err = new Error(
          'BugSplat has not been initialized. Call init() first.'
        );
        setError(err);
        return;
      }

      setLoading(true);
      setError(null);
      setResponse(null);

      try {
        const result = await client.postFeedback(group, options);
        setResponse(result);
        if (result.error) {
          setError(result.error);
        }
      } catch (e) {
        setError(e instanceof Error ? e : new Error(String(e)));
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { postFeedback, loading, response, error };
}
