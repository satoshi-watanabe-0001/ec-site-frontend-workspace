/**
 * @fileoverview Zodを使用したレビューバリデーションスキーマ
 * @module lib/schemas/review.schema
 */

import { z } from 'zod';

/**
 * レビュー評価バリデーション（1-5の整数）
 */
const ratingSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
]);

/**
 * レビューステータスバリデーション
 */
const reviewStatusSchema = z.enum(['PUBLISHED', 'DRAFT', 'HIDDEN', 'DELETED']);

/**
 * レビュー作成リクエストバリデーションスキーマ
 */
export const createReviewSchema = z.object({
  productId: z
    .string()
    .min(1, '商品IDは必須です'),
  rating: ratingSchema,
  title: z
    .string()
    .min(1, 'タイトルは必須です')
    .max(100, 'タイトルは100文字以内で入力してください'),
  content: z
    .string()
    .min(10, 'レビュー内容は10文字以上で入力してください')
    .max(2000, 'レビュー内容は2000文字以内で入力してください'),
});

/**
 * レビュー更新リクエストバリデーションスキーマ
 */
export const updateReviewSchema = z.object({
  rating: ratingSchema.optional(),
  title: z
    .string()
    .min(1, 'タイトルは必須です')
    .max(100, 'タイトルは100文字以内で入力してください')
    .optional(),
  content: z
    .string()
    .min(10, 'レビュー内容は10文字以上で入力してください')
    .max(2000, 'レビュー内容は2000文字以内で入力してください')
    .optional(),
});

/**
 * レビュー一覧取得パラメータバリデーションスキーマ
 */
export const getReviewsParamsSchema = z.object({
  page: z.number().int().positive().optional().default(1),
  limit: z.number().int().positive().max(100).optional().default(10),
  status: reviewStatusSchema.optional(),
  sortBy: z.enum(['createdAt', 'updatedAt', 'rating']).optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

/**
 * スキーマから派生した型定義
 */
export type CreateReviewFormData = z.infer<typeof createReviewSchema>;
export type UpdateReviewFormData = z.infer<typeof updateReviewSchema>;
export type GetReviewsParamsData = z.infer<typeof getReviewsParamsSchema>;
