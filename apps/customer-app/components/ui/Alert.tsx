/**
 * @fileoverview アラートコンポーネント
 * @module components/ui/Alert
 */

'use client';

interface AlertProps {
  type: 'success' | 'error';
  message: string;
}

/**
 * アラートコンポーネント
 * 
 * WCAG 2.1 Level AA対応:
 * - role="alert"でスクリーンリーダーに警告を通知
 * - aria-live="assertive"（エラー）/ "polite"（成功）で適切な通知レベル
 * - 十分なカラーコントラスト比（4.5:1以上）
 * 
 * @param props - アラートプロパティ
 * @param props.type - アラートタイプ（'success' | 'error'）
 * @param props.message - 表示メッセージ
 * @returns アラートコンポーネント
 */
export default function Alert({ type, message }: AlertProps) {
  const styles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
  };

  const ariaLive = type === 'error' ? 'assertive' : 'polite';

  return (
    <div
      className={`${styles[type]} border px-4 py-3 rounded`}
      role="alert"
      aria-live={ariaLive}
    >
      {message}
    </div>
  );
}
