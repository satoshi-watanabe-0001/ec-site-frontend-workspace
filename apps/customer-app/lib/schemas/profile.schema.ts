/**
 * @fileoverview Zodを使用したプロフィールバリデーションスキーマ
 * @module lib/schemas/profile.schema
 */

import { z } from 'zod';

/**
 * 電話番号バリデーション用正規表現パターン
 * 数字、ハイフン、プラス記号、括弧、スペースを許可
 */
const PHONE_REGEX = /^[0-9\-+()\s]*$/;

/**
 * 郵便番号バリデーション用正規表現パターン
 * 数字とハイフンを許可
 */
const POSTAL_CODE_REGEX = /^[0-9\-]*$/;

/**
 * プロフィール更新リクエストバリデーションスキーマ
 * バックエンドのUpdateProfileRequestバリデーション要件に対応
 */
export const profileSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must not exceed 100 characters'),
  phoneNumber: z
    .string()
    .regex(PHONE_REGEX, 'Phone number must contain only numbers, hyphens, plus signs, parentheses, and spaces')
    .max(20, 'Phone number must not exceed 20 characters')
    .optional()
    .or(z.literal('')),
  postalCode: z
    .string()
    .regex(POSTAL_CODE_REGEX, 'Postal code must contain only numbers and hyphens')
    .max(10, 'Postal code must not exceed 10 characters')
    .optional()
    .or(z.literal('')),
  prefecture: z
    .string()
    .max(50, 'Prefecture must not exceed 50 characters')
    .optional()
    .or(z.literal('')),
  city: z
    .string()
    .max(100, 'City must not exceed 100 characters')
    .optional()
    .or(z.literal('')),
  streetAddress: z
    .string()
    .max(200, 'Street address must not exceed 200 characters')
    .optional()
    .or(z.literal('')),
  building: z
    .string()
    .max(100, 'Building must not exceed 100 characters')
    .optional()
    .or(z.literal('')),
});

/**
 * スキーマから派生した型定義
 */
export type ProfileFormData = z.infer<typeof profileSchema>;
