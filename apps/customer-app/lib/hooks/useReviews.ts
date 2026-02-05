/**
 * @fileoverview レビュー管理機能のカスタムフック
 * @module lib/hooks/useReviews
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} from '../api/reviews';
import type { GetReviewsParams, UpdateReviewRequest } from '../types/review.types';

/**
 * レビュークエリキー
 */
const REVIEWS_QUERY_KEY = 'reviews';
const REVIEW_DETAIL_QUERY_KEY = 'review-detail';

/**
 * レビュー一覧取得用カスタムフック
 * 
 * 提供機能:
 * - React Queryによるレビュー一覧データ取得
 * - ページネーション対応
 * - ローディングとエラー状態
 * 
 * @param params - 取得パラメータ（ページネーション、フィルタ、ソート）
 * @returns レビュー一覧データ、ローディング状態、エラー
 */
export const useReviews = (params: GetReviewsParams = {}) => {
  const {
    data: reviewsData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [REVIEWS_QUERY_KEY, params],
    queryFn: () => getReviews(params),
    retry: 1,
  });

  return {
    reviews: reviewsData?.reviews ?? [],
    pagination: reviewsData?.pagination,
    isLoading,
    error,
    refetch,
  };
};

/**
 * レビュー詳細取得用カスタムフック
 * 
 * @param id - レビューID
 * @returns レビュー詳細データ、ローディング状態、エラー
 */
export const useReviewDetail = (id: string) => {
  const {
    data: review,
    isLoading,
    error,
  } = useQuery({
    queryKey: [REVIEW_DETAIL_QUERY_KEY, id],
    queryFn: () => getReviewById(id),
    enabled: !!id,
    retry: 1,
  });

  return {
    review,
    isLoading,
    error,
  };
};

/**
 * レビュー操作用カスタムフック
 * 
 * 提供機能:
 * - レビュー作成ミューテーション
 * - レビュー更新ミューテーション
 * - レビュー削除ミューテーション
 * - 自動キャッシュ無効化
 * 
 * @returns ミューテーション関数と状態
 */
export const useReviewMutations = () => {
  const queryClient = useQueryClient();

  const {
    mutate: createReviewMutation,
    mutateAsync: createReviewAsync,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: createReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [REVIEWS_QUERY_KEY] });
    },
  });

  const {
    mutate: updateReviewMutation,
    mutateAsync: updateReviewAsync,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateReviewRequest }) =>
      updateReview(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [REVIEWS_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [REVIEW_DETAIL_QUERY_KEY, variables.id] });
    },
  });

  const {
    mutate: deleteReviewMutation,
    mutateAsync: deleteReviewAsync,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: deleteReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [REVIEWS_QUERY_KEY] });
    },
  });

  return {
    createReview: createReviewMutation,
    createReviewAsync,
    isCreating,
    createError,
    updateReview: updateReviewMutation,
    updateReviewAsync,
    isUpdating,
    updateError,
    deleteReview: deleteReviewMutation,
    deleteReviewAsync,
    isDeleting,
    deleteError,
  };
};
