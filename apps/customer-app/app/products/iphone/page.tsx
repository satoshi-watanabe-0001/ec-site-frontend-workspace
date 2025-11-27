/**
 * @fileoverview iPhoneカテゴリページ
 * @module app/products/iphone/page
 * 
 * iPhoneカテゴリの製品一覧を表示するページ
 * バックエンドAPIからデータを取得し、グリッドレイアウトで表示
 */

import { IPhoneProductGrid } from '@/components/product/IPhoneProductGrid';

/**
 * ページメタデータ
 */
export const metadata = {
  title: 'iPhone | 製品一覧',
  description: 'iPhoneの製品一覧ページです。最新のiPhoneモデルをご覧いただけます。',
};

/**
 * iPhoneカテゴリページコンポーネント
 * 
 * @returns iPhoneカテゴリページのJSX
 */
export default function IPhoneCategoryPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">iPhone</h1>
          <p className="mt-2 text-gray-600">
            最新のiPhoneモデルをお選びください
          </p>
        </header>

        <IPhoneProductGrid />
      </div>
    </main>
  );
}
