/**
 * @fileoverview マイページ レビュー管理ページ
 * @module app/mypage/reviews/page
 */

import Link from 'next/link';
import ReviewList from '@/components/reviews/ReviewList';

/**
 * マイページ レビュー管理ページコンポーネント
 * 
 * PBI-034-FE / EC-221: マイページレビュー管理画面
 * 
 * ユーザーが投稿したレビューの一覧表示と管理機能を提供:
 * - レビュー一覧表示
 * - ページネーション
 * - 編集・削除機能（将来拡張用）
 * 
 * @returns マイページ レビュー管理ページ
 */
export default function MyPageReviewsPage() {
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
            <Link href="/profile/edit" className="text-gray-600 hover:text-gray-900">
              プロフィール編集
            </Link>
            <Link href="/mypage/reviews" className="text-blue-600 font-medium">
              レビュー管理
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900">レビュー管理</h2>
          <p className="mt-2 text-sm text-gray-600">
            投稿したレビューの確認・編集・削除ができます。
          </p>
        </div>
        
        <ReviewList />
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
