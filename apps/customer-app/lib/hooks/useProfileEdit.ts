/**
 * @fileoverview プロフィール編集機能のカスタムフック
 * @module lib/hooks/useProfileEdit
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getProfile, updateProfile } from '../api/profile';
import type { ProfileFormData } from '../schemas/profile.schema';

/**
 * プロフィール編集用カスタムフック
 * 
 * 提供機能:
 * - React Queryによるプロフィールデータ取得
 * - プロフィール更新ミューテーション
 * - ローディングとエラー状態
 * - 自動キャッシュ無効化
 * 
 * @returns プロフィールデータ、ミューテーション関数、状態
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
