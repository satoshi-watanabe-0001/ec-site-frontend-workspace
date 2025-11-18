/**
 * @fileoverview 在庫表示機能のバリデーションスキーマ
 * @module lib/schemas/inventory.schema
 */

import { z } from 'zod';

/**
 * 在庫ステータスのZodスキーマ
 * 商品の在庫状況を検証
 */
export const inventoryStatusSchema = z.enum(['available', 'low', 'out_of_stock']);

/**
 * 在庫アイテムのZodスキーマ
 * バックエンドからの在庫データを検証
 */
export const inventoryItemSchema = z.object({
  id: z.string().min(1, '商品IDは必須です'),
  productName: z.string().min(1, '商品名は必須です'),
  stockLevel: z.number().int().min(0, '在庫数は0以上である必要があります'),
  status: inventoryStatusSchema,
  lastUpdated: z.string().optional(),
});

/**
 * 在庫一覧レスポンスのZodスキーマ
 * バックエンドからの在庫一覧レスポンスを検証
 */
export const inventoryListResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.array(inventoryItemSchema),
});

/**
 * 在庫アイテムの型定義
 * inventoryItemSchemaから推論
 */
export type InventoryItemFormData = z.infer<typeof inventoryItemSchema>;

/**
 * 在庫一覧レスポンスの型定義
 * inventoryListResponseSchemaから推論
 */
export type InventoryListResponseFormData = z.infer<typeof inventoryListResponseSchema>;
