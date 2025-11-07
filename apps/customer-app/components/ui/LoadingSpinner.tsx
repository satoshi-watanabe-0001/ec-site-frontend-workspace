/**
 * @fileoverview ローディングスピナーコンポーネント
 * @module components/ui/LoadingSpinner
 */

'use client';

/**
 * ローディングスピナーコンポーネント
 * 
 * WCAG 2.1 Level AA対応:
 * - role="status"でスクリーンリーダーに状態を通知
 * - aria-live="polite"で非侵襲的な通知
 * - sr-onlyクラスでスクリーンリーダー用テキストを提供
 * 
 * @returns ローディングスピナー
 */
export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center min-h-screen" role="status" aria-live="polite">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      <span className="sr-only">読み込み中...</span>
    </div>
  );
}
