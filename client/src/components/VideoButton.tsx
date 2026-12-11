// client/src/components/VideoButton.tsx
import { useQuery } from '@tanstack/react-query';
import { Youtube } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { queryKeys } from '@/lib/queryClient';
import type { Meal } from '@/lib/types';

/**
 * Link to a YouTube video for the recipe. Looking one up costs recipe-service
 * quota, so it only happens when the user asks. Recipes saved with a video
 * link (older saves) show it straight away.
 */
export function VideoButton({ meal }: { meal: Meal }) {
  const [requested, setRequested] = useState(false);
  const video = useQuery({
    queryKey: queryKeys.video(meal.id),
    queryFn: ({ signal }) => api.video(meal.id, signal),
    enabled: requested && !meal.youtube,
    staleTime: Infinity,
  });

  const url = meal.youtube ?? video.data;
  if (url) {
    return (
      <Button variant="outline" asChild>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Youtube aria-hidden="true" /> Watch on YouTube
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Button>
    );
  }
  if (video.data === null) {
    return (
      <Button variant="outline" disabled>
        <Youtube aria-hidden="true" /> No video found
      </Button>
    );
  }
  return (
    <Button
      variant="outline"
      onClick={() => (video.isError ? void video.refetch() : setRequested(true))}
      disabled={video.isFetching}
      title={video.isError ? video.error.message : undefined}
    >
      <Youtube aria-hidden="true" /> {video.isFetching ? 'Finding a video…' : video.isError ? 'Video unavailable, retry' : 'Find a video'}
    </Button>
  );
}
