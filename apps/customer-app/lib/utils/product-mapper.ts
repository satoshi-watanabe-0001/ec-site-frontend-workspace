/**
 * @fileoverview 製品データマッピングユーティリティ
 * @module lib/utils/product-mapper
 * 
 * バックエンドAPIのProductCardDtoをフロントエンドのDevice型に変換する
 * 価格フォーマットとキャンペーンラベルの変換を行う
 */

import type { ProductCardDto, Device } from '../api/types';

/**
 * 金額を日本円形式にフォーマット
 * 
 * @param amount - 金額（数値）
 * @returns フォーマットされた金額文字列（例: "189,800円"）
 */
export const formatCurrency = (amount: number): string => {
  return `${amount.toLocaleString('ja-JP')}円`;
};

/**
 * 月額料金をフォーマット
 * 
 * @param amount - 月額金額（数値）
 * @returns フォーマットされた月額文字列（例: "7,283円/月"）
 */
export const formatMonthlyPrice = (amount: number): string => {
  return `${amount.toLocaleString('ja-JP')}円/月`;
};

/**
 * ProductCardDtoをDevice型に変換
 * 
 * バックエンドAPIから返される製品データをフロントエンドで使用する形式に変換
 * 
 * 変換内容:
 * - productId (number) → id (string)
 * - modelName → name
 * - manufacturer → brand
 * - priceInfo.regularPrice → price（フォーマット済み）
 * - priceInfo.campaignPrice → campaignPrice（フォーマット済み、オプション）
 * - priceInfo.monthlyPrice → monthlyPrice（フォーマット済み、オプション）
 * - campaignBadges → labels（ラベル文字列の配列）
 * 
 * @param dto - バックエンドAPIから返されるProductCardDto
 * @returns フロントエンド用のDevice型データ
 */
export const mapProductCardDtoToDevice = (dto: ProductCardDto): Device => {
  const labels: string[] = [];

  if (dto.campaignBadges && dto.campaignBadges.length > 0) {
    dto.campaignBadges.forEach((badge) => {
      labels.push(badge.label);
    });
  }

  return {
    id: dto.productId.toString(),
    name: dto.modelName,
    brand: dto.manufacturer,
    price: formatCurrency(dto.priceInfo.regularPrice),
    campaignPrice: dto.priceInfo.campaignPrice
      ? formatCurrency(dto.priceInfo.campaignPrice)
      : undefined,
    monthlyPrice: dto.priceInfo.monthlyPrice
      ? formatMonthlyPrice(dto.priceInfo.monthlyPrice)
      : undefined,
    imageUrl: dto.imageUrl,
    storageOptions: dto.storageOptions,
    colorOptions: dto.colorOptions,
    labels,
    inStock: dto.availability?.inStock ?? true,
  };
};

/**
 * ProductCardDto配列をDevice配列に変換
 * 
 * @param dtos - ProductCardDtoの配列
 * @returns Device型の配列
 */
export const mapProductCardDtosToDevices = (dtos: ProductCardDto[]): Device[] => {
  return dtos.map(mapProductCardDtoToDevice);
};
