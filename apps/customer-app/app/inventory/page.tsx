/**
 * @fileoverview 在庫表示画面
 * @module app/inventory/page
 */

import Link from 'next/link';
import InventoryList from '@/components/inventory/InventoryList';

/**
 * 在庫表示ページコンポーネント
 * 
 * EC-178: 在庫表示画面（PBI-013-FE）
 * 
 * 顧客が商品の在庫状況をリアルタイムで確認できるページを提供:
 * - 商品名
 * - 在庫数
 * - 在庫ステータス（在庫あり/在庫わずか/在庫切れ）
 * - 30秒ごとの自動更新
 * 
 * @returns 在庫表示ページ
 */
export default function InventoryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">ECサイト</h1>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 py-3">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              ホーム
            </Link>
            <Link href="/inventory" className="text-blue-600 font-medium">
              在庫表示
            </Link>
            <Link href="/profile/edit" className="text-gray-600 hover:text-gray-900">
              プロフィール編集
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">在庫一覧</h2>
          <p className="text-gray-600">
            商品の在庫状況をリアルタイムで確認できます（30秒ごとに自動更新）
          </p>
        </div>
        
        <InventoryList />
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2025 ECサイト. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
