/**
 * @fileoverview 在庫表示機能のAPI関数
 * @module lib/api/inventory
 */

import type { InventoryListResponse, InventoryItem } from './types';

/**
 * モックデータ: 在庫一覧
 * バックエンドAPI実装完了まで使用
 * 
 * NOTE: PBI-013-BE完了後、実際のAPIエンドポイントに切り替える
 */
const MOCK_INVENTORY_DATA: InventoryItem[] = [
  {
    id: '1',
    productName: 'サンプル商品 1',
    stockLevel: 10,
    status: 'available',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '2',
    productName: 'サンプル商品 2',
    stockLevel: 2,
    status: 'low',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '3',
    productName: 'サンプル商品 3',
    stockLevel: 0,
    status: 'out_of_stock',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '4',
    productName: 'サンプル商品 4',
    stockLevel: 25,
    status: 'available',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '5',
    productName: 'サンプル商品 5',
    stockLevel: 3,
    status: 'low',
    lastUpdated: new Date().toISOString(),
  },
];

/**
 * 在庫一覧を取得
 * 
 * 現在はモックデータを返す。
 * バックエンドAPI実装後、Product Service (port 8082) のエンドポイントに接続。
 * 
 * @returns 在庫一覧レスポンス
 * @throws {AxiosError} API呼び出しエラー
 */
export async function getInventoryList(): Promise<InventoryListResponse> {

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 'success',
        message: '在庫一覧を取得しました',
        data: MOCK_INVENTORY_DATA,
      });
    }, 500); // ネットワーク遅延をシミュレート
  });
}

/**
 * 在庫アイテムをIDで取得
 * 
 * 現在はモックデータを返す。
 * バックエンドAPI実装後、Product Service (port 8082) のエンドポイントに接続。
 * 
 * @param id - 在庫アイテムID
 * @returns 在庫アイテム
 * @throws {AxiosError} API呼び出しエラー
 */
export async function getInventoryById(id: string): Promise<InventoryItem> {

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const item = MOCK_INVENTORY_DATA.find((i) => i.id === id);
      if (item) {
        resolve(item);
      } else {
        reject(new Error('在庫アイテムが見つかりません'));
      }
    }, 300); // ネットワーク遅延をシミュレート
  });
}
