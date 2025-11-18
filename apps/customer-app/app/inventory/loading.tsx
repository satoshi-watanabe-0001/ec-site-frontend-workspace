/**
 * @fileoverview 在庫表示画面のローディング状態コンポーネント
 * @module app/inventory/loading
 */

import LoadingSpinner from '@/components/ui/LoadingSpinner';

/**
 * 在庫表示画面のローディングコンポーネント
 * 
 * Next.js App Routerのloading.tsxパターンを使用
 * ページ読み込み中に自動的に表示される
 * 
 * @returns ローディング画面コンポーネント
 */
export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <LoadingSpinner />
    </div>
  );
}
