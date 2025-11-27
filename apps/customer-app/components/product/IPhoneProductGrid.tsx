/**
 * @fileoverview iPhoneカテゴリ製品グリッドコンポーネント
 * @module components/product/IPhoneProductGrid
 * 
 * iPhoneカテゴリの製品をグリッドレイアウトで表示
 * バックエンドAPIからデータを取得し、ソート機能を提供
 */

'use client';

import { useState, useMemo } from 'react';
import { useCategoryProducts } from '@/lib/hooks/useCategoryProducts';
import { mapProductCardDtosToDevices } from '@/lib/utils/product-mapper';
import { ProductCard } from './ProductCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Alert } from '@/components/ui/Alert';

/**
 * IPhoneProductGridコンポーネントのProps
 */
interface IPhoneProductGridProps {
  className?: string;
}

/**
 * ソートオプションの型
 */
type SortOption = 'name' | 'price';

/**
 * iPhoneカテゴリ製品グリッドコンポーネント
 * 
 * 機能:
 * - バックエンドAPIからiPhone製品データを取得
 * - ローディング状態の表示
 * - エラー状態の表示
 * - 名前順/価格順のクライアントサイドソート
 * - レスポンシブグリッドレイアウト（1〜4列）
 * 
 * 設計決定:
 * - ソート: クライアントサイドソートを採用（シンプルさとUX向上のため）
 * - データ構造: 単一バリアント情報のみ表示（APIの制約に対応）
 * 
 * @param props - コンポーネントProps
 * @returns iPhoneカテゴリグリッドのJSX
 */
export const IPhoneProductGrid: React.FC<IPhoneProductGridProps> = ({
  className = '',
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('name');

  const { products, isLoading, error } = useCategoryProducts('iphone');

  const devices = useMemo(() => {
    return mapProductCardDtosToDevices(products);
  }, [products]);

  const sortedDevices = useMemo(() => {
    return [...devices].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name, 'ja');
      }
      const priceA = parseInt(a.price.replace(/[^0-9]/g, ''), 10);
      const priceB = parseInt(b.price.replace(/[^0-9]/g, ''), 10);
      return priceB - priceA;
    });
  }, [devices, sortBy]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="error" className="my-8">
        製品の読み込みに失敗しました: {error}
      </Alert>
    );
  }

  if (devices.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">製品が見つかりませんでした。</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">
          {devices.length}件の製品が見つかりました
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-gray-600">
            並び替え:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="製品の並び替え"
          >
            <option value="name">名前順</option>
            <option value="price">価格順</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedDevices.map((device) => (
          <ProductCard key={device.id} product={device} />
        ))}
      </div>
    </div>
  );
};
