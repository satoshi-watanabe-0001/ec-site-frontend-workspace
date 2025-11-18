/**
 * @fileoverview 在庫表示機能のカスタムフック
 * @module lib/hooks/useInventory
 */

import { useQuery } from '@tanstack/react-query';
import { getInventoryList } from '../api/inventory';

/**
 * 在庫一覧取得用カスタムフック
 * 
 * 提供機能:
 * - React Queryによる在庫データ取得
 * - リアルタイム更新（30秒ごとに自動再取得）
 * - ローディングとエラー状態
 * - 自動キャッシュ管理
 * 
 * NOTE: リアルタイム要件のため、staleTimeを30秒に設定
 * 
 * @returns 在庫一覧データ、ローディング状態、エラー状態
 */
export const useInventory = () => {
  const {
    data: inventoryList,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['inventory'],
    queryFn: getInventoryList,
    staleTime: 30000, // 30秒後にデータを古いと判断
    refetchInterval: 30000, // 30秒ごとに自動再取得
    retry: 1,
  });

  return {
    inventoryList: inventoryList?.data || [],
    isLoading,
    error,
    refetch,
  };
};
