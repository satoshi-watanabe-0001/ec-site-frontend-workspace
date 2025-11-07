/**
 * @fileoverview Custom hook for profile editing functionality
 * @module lib/hooks/useProfileEdit
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getProfile, updateProfile } from '../api/profile';
import type { ProfileFormData } from '../schemas/profile.schema';

/**
 * Custom hook for profile editing
 * 
 * Provides:
 * - Profile data fetching with React Query
 * - Profile update mutation
 * - Loading and error states
 * - Automatic cache invalidation
 * 
 * @returns Profile data, mutation function, and states
 */
export const useProfileEdit = () => {
  const queryClient = useQueryClient();

  const {
    data: profile,
    isLoading: isLoadingProfile,
    error: profileError,
  } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
    retry: 1,
  });

  const {
    mutate: updateProfileMutation,
    mutateAsync: updateProfileAsync,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });

  return {
    profile,
    isLoadingProfile,
    profileError,
    updateProfile: updateProfileMutation,
    updateProfileAsync,
    isUpdating,
    updateError,
  };
};
