/**
 * @fileoverview フォームエラー処理ユーティリティ
 * @module lib/utils/form-errors
 */

import { UseFormSetError, FieldValues, Path } from 'react-hook-form';

/**
 * APIから返されたフィールドエラーをReact Hook Formに適用
 * 
 * @param setError - React Hook FormのsetError関数
 * @param fieldErrors - フィールド名とエラーメッセージのマップ
 */
export function applyFieldErrors<T extends FieldValues>(
  setError: UseFormSetError<T>,
  fieldErrors: Record<string, string>
): void {
  Object.entries(fieldErrors).forEach(([field, message]) => {
    setError(field as Path<T>, {
      type: 'manual',
      message,
    });
  });
}
