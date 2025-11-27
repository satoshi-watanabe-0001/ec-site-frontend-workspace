/**
 * @fileoverview カテゴリ製品取得用カスタムフック
 * @module lib/hooks/useCategoryProducts
 * 
 * TanStack Queryを使用してカテゴリ別製品一覧を取得するフック
 * 5分のstaleTimeでキャッシュを管理
 */

'use client';

import { useQuery } from '@tanstack/react-query';
import { getCategoryProducts } from '../api/category';
import type { FilterParams } from '../api/types';

/**
 * カテゴリ製品取得用カスタムフック
 * 
 * 提供機能:
 * - React Queryによるカテゴリ製品データ取得
 * - ローディングとエラー状態の管理
 * - 5分間のキャッシュ（staleTime）
 * - フィルタパラメータのサポート
 * 
 * @param categoryCode - カテゴリコード（例: 'iphone', 'android'）
 * @param filters - フィルタパラメータ（オプション）
 * @returns 製品データ、ローディング状態、エラー状態
 */
export const useCategoryProducts = (
  categoryCode: string,
  filters?: FilterParams
) => {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['categoryProducts', categoryCode, filters],
    queryFn: () => getCategoryProducts(categoryCode, filters),
    staleTime: 5 * 60 * 1000,
    retry: 1,
    enabled: !!categoryCode,
  });

  return {
    products: data?.products ?? [],
    categoryName: data?.categoryName ?? '',
    totalCount: data?.totalCount ?? 0,
    isLoading,
    error: error instanceof Error ? error.message : null,
    refetch,
  };
};
