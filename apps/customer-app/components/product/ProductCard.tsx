/**
 * @fileoverview 製品カードコンポーネント
 * @module components/product/ProductCard
 * 
 * 個別の製品情報を表示するカードコンポーネント
 * 画像、価格、ストレージオプション、カラーオプションを表示
 */

'use client';

import Image from 'next/image';
import type { Device } from '@/lib/api/types';

/**
 * ProductCardコンポーネントのProps
 */
interface ProductCardProps {
  product: Device;
  className?: string;
}

/**
 * 製品カードコンポーネント
 * 
 * 製品の詳細情報をカード形式で表示
 * - 製品画像
 * - 製品名とブランド
 * - 価格情報（通常価格、キャンペーン価格、月額）
 * - ストレージオプション
 * - カラーオプション（色ドット表示）
 * - キャンペーンラベル
 * 
 * @param props - コンポーネントProps
 * @returns 製品カードのJSX
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  className = '',
}) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}
    >
      <div className="relative aspect-square bg-gray-100">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-contain p-4"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {product.labels.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.labels.map((label, index) => (
              <span
                key={index}
                className="bg-red-500 text-white text-xs px-2 py-1 rounded"
              >
                {label}
              </span>
            ))}
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">在庫切れ</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        <div className="mb-3">
          {product.campaignPrice ? (
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-red-600">
                {product.campaignPrice}
              </span>
              <span className="text-sm text-gray-400 line-through">
                {product.price}
              </span>
            </div>
          ) : (
            <span className="text-lg font-bold text-gray-900">
              {product.price}
            </span>
          )}
          {product.monthlyPrice && (
            <p className="text-sm text-gray-600 mt-1">
              分割払い: {product.monthlyPrice}
            </p>
          )}
        </div>

        {product.storageOptions.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-gray-500 mb-1">ストレージ</p>
            <div className="flex flex-wrap gap-1">
              {product.storageOptions.map((storage) => (
                <span
                  key={storage}
                  className="text-xs bg-gray-100 px-2 py-1 rounded"
                >
                  {storage}
                </span>
              ))}
            </div>
          </div>
        )}

        {product.colorOptions.length > 0 && (
          <div>
            <p className="text-xs text-gray-500 mb-1">カラー</p>
            <div className="flex gap-1">
              {product.colorOptions.map((color) => (
                <div
                  key={color.code}
                  className="w-5 h-5 rounded-full border border-gray-300"
                  style={{ backgroundColor: color.code }}
                  title={color.name}
                  aria-label={color.name}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
