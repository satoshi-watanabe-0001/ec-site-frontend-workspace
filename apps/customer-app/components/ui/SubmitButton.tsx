/**
 * @fileoverview 送信ボタンコンポーネント
 * @module components/ui/SubmitButton
 */

'use client';

interface SubmitButtonProps {
  isLoading: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

/**
 * 送信ボタンコンポーネント
 * 
 * WCAG 2.1 Level AA対応:
 * - aria-busy="true"でローディング状態を通知
 * - disabled状態で適切なスタイルとカーソル
 * - 十分なカラーコントラスト比（4.5:1以上）
 * - フォーカス時の視覚的フィードバック
 * 
 * @param props - ボタンプロパティ
 * @param props.isLoading - ローディング状態
 * @param props.disabled - 無効化状態
 * @param props.children - ボタンテキスト
 * @returns 送信ボタンコンポーネント
 */
export default function SubmitButton({ isLoading, disabled = false, children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled || isLoading}
      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      aria-busy={isLoading}
    >
      {isLoading ? (
        <>
          <span className="inline-block animate-spin mr-2">⏳</span>
          更新中...
        </>
      ) : (
        children
      )}
    </button>
  );
}
