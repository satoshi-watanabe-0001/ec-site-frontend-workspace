/**
 * @fileoverview 在庫アイテム表示コンポーネント
 * @module components/inventory/InventoryItem
 */

'use client';

import type { InventoryItem as InventoryItemType } from '@/lib/api/types';

/**
 * InventoryItemコンポーネントのProps
 */
interface InventoryItemProps {
  item: InventoryItemType;
}

/**
 * 在庫ステータスに応じた表示テキストを取得
 * 
 * @param status - 在庫ステータス
 * @returns 表示用テキスト
 */
const getStatusText = (status: string): string => {
  switch (status) {
    case 'available':
      return '在庫あり';
    case 'low':
      return '在庫わずか';
    case 'out_of_stock':
      return '在庫切れ';
    default:
      return '不明';
  }
};

/**
 * 在庫ステータスに応じたスタイルクラスを取得
 * 
 * @param status - 在庫ステータス
 * @returns Tailwind CSSクラス名
 */
const getStatusClass = (status: string): string => {
  switch (status) {
    case 'available':
      return 'bg-green-100 text-green-800';
    case 'low':
      return 'bg-yellow-100 text-yellow-800';
    case 'out_of_stock':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

/**
 * 在庫アイテム表示コンポーネント
 * 
 * 機能:
 * - 商品名、在庫数、ステータスを表示
 * - レスポンシブデザイン対応
 * - アクセシビリティ対応（WCAG 2.1 Level AA）
 * 
 * @param props - コンポーネントProps
 * @returns 在庫アイテムコンポーネント
 */
export default function InventoryItem({ item }: InventoryItemProps) {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-4 sm:p-6 hover:shadow-lg transition-shadow"
      role="article"
      aria-label={`${item.productName}の在庫情報`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {item.productName}
          </h3>
          <p className="text-sm text-gray-600">
            在庫数: <span className="font-medium">{item.stockLevel}</span>
          </p>
        </div>
        
        <div className="flex items-center">
          <span
            className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusClass(item.status)}`}
            role="status"
            aria-label={`在庫状況: ${getStatusText(item.status)}`}
          >
            {getStatusText(item.status)}
          </span>
        </div>
      </div>
    </div>
  );
}
