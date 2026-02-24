import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { LeaderBoardEntry } from '../backend';

export function useGetLeaderboard() {
  const { actor, isFetching } = useActor();

  return useQuery<LeaderBoardEntry[]>({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopLeaderboardEntries();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useSubmitScore() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (entry: LeaderBoardEntry) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addScore(entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
    },
  });
}
