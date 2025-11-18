/**
 * @fileoverview 在庫一覧表示コンポーネント
 * @module components/inventory/InventoryList
 */

'use client';

import { useInventory } from '@/lib/hooks/useInventory';
import { extractErrorMessage } from '@/lib/api/client';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Alert from '@/components/ui/Alert';
import InventoryItem from './InventoryItem';

/**
 * 在庫一覧表示コンポーネント
 * 
 * 機能:
 * - 在庫一覧の取得と表示
 * - ローディング状態の表示
 * - エラー状態の表示
 * - レスポンシブグリッドレイアウト
 * - リアルタイム更新（30秒ごと）
 * 
 * @returns 在庫一覧コンポーネント
 */
export default function InventoryList() {
  const { inventoryList, isLoading, error } = useInventory();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    const errorMessage = extractErrorMessage(error);
    return (
      <div className="max-w-4xl mx-auto">
        <Alert type="error" message={errorMessage} />
      </div>
    );
  }

  if (!inventoryList || inventoryList.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <Alert type="info" message="在庫データがありません" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {inventoryList.map((item) => (
          <InventoryItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
