/**
 * @fileoverview 汎用フォームフィールドコンポーネント
 * @module components/ui/FormField
 */

'use client';

import { UseFormRegisterReturn, FieldError } from 'react-hook-form';

interface FormFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'tel' | 'email' | 'password';
  required?: boolean;
  error?: FieldError;
  register: UseFormRegisterReturn;
  placeholder?: string;
}

/**
 * 汎用フォームフィールドコンポーネント
 * 
 * WCAG 2.1 Level AA対応:
 * - aria-required="true"で必須フィールドを明示
 * - aria-invalid="true"でエラー状態を通知
 * - aria-describedby でエラーメッセージとの関連付け
 * - role="alert"でエラーメッセージを即座に通知
 * - 十分なカラーコントラスト比（4.5:1以上）
 * 
 * @param props - フォームフィールドプロパティ
 * @param props.id - フィールドID
 * @param props.label - ラベルテキスト
 * @param props.type - 入力タイプ（デフォルト: 'text'）
 * @param props.required - 必須フィールドかどうか
 * @param props.error - バリデーションエラー
 * @param props.register - React Hook Formのregister関数の戻り値
 * @param props.placeholder - プレースホルダーテキスト
 * @returns フォームフィールドコンポーネント
 */
export default function FormField({
  id,
  label,
  type = 'text',
  required = false,
  error,
  register,
  placeholder,
}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500" aria-label="required"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        {...register}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        aria-required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-600" role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
}
