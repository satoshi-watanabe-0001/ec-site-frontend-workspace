/**
 * @fileoverview マイページ レビュー管理ページ ローディング状態
 * @module app/mypage/reviews/loading
 */

import LoadingSpinner from '@/components/ui/LoadingSpinner';

/**
 * レビュー管理ページのローディングコンポーネント
 * 
 * Next.js App Routerのローディング規約に従い、
 * ページ読み込み中に表示されるコンポーネント
 * 
 * @returns ローディングスピナー
 */
export default function ReviewsLoading() {
  return <LoadingSpinner />;
}
