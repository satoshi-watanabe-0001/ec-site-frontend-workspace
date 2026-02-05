/**
 * @fileoverview レビューアイテムコンポーネント
 * @module components/reviews/ReviewItem
 */

'use client';

import type { ReviewResponse } from '@/lib/types/review.types';

/**
 * レビューアイテムプロパティ
 */
interface ReviewItemProps {
  review: ReviewResponse;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

/**
 * 星評価を表示するコンポーネント
 * 
 * @param rating - 評価値（1-5）
 * @returns 星評価表示
 */
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center" aria-label={`評価: ${rating}点（5点満点）`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-5 h-5 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-2 text-sm text-gray-600">{rating}.0</span>
    </div>
  );
};

/**
 * 日付をフォーマットする関数
 * 
 * @param dateString - ISO形式の日付文字列
 * @returns フォーマットされた日付文字列
 */
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * レビューアイテムコンポーネント
 * 
 * WCAG 2.1 Level AA対応:
 * - セマンティックなHTML構造（article要素）
 * - 適切なaria-label属性
 * - キーボードアクセシビリティ
 * - 十分なカラーコントラスト
 * 
 * @param props - レビューアイテムプロパティ
 * @returns レビューアイテムコンポーネント
 */
export default function ReviewItem({ review, onEdit, onDelete }: ReviewItemProps) {
  return (
    <article
      className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
      aria-labelledby={`review-title-${review.id}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        {review.product.imageUrl && (
          <div className="flex-shrink-0">
            <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden">
              <img
                src={review.product.imageUrl}
                alt={review.product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          </div>
        )}
        
        <div className="flex-grow min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3
              id={`review-title-${review.id}`}
              className="text-lg font-semibold text-gray-900 truncate"
            >
              {review.title}
            </h3>
            <StarRating rating={review.rating} />
          </div>
          
          <p className="text-sm text-gray-600 mb-2">
            商品: <span className="font-medium">{review.product.name}</span>
          </p>
          
          <p className="text-gray-700 mb-4 line-clamp-3">{review.content}</p>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-gray-500">
            <div className="flex items-center gap-4">
              <span>投稿日: {formatDate(review.createdAt)}</span>
              {review.createdAt !== review.updatedAt && (
                <span>更新日: {formatDate(review.updatedAt)}</span>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-gray-600">
                {review.helpfulCount}人が参考になったと評価
              </span>
            </div>
          </div>
          
          {(onEdit || onDelete) && (
            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(review.id)}
                  className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                  aria-label={`「${review.title}」を編集`}
                >
                  編集
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(review.id)}
                  className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                  aria-label={`「${review.title}」を削除`}
                >
                  削除
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
