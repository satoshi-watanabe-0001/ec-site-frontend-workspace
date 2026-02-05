/**
 * @fileoverview レビュー一覧コンポーネント
 * @module components/reviews/ReviewList
 */

'use client';

import { useState } from 'react';
import { useReviews, useReviewMutations } from '@/lib/hooks/useReviews';
import ReviewItem from './ReviewItem';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Alert from '@/components/ui/Alert';
import { extractErrorMessage } from '@/lib/api/client';

/**
 * レビュー一覧コンポーネント
 * 
 * WCAG 2.1 Level AA対応:
 * - セマンティックなHTML構造
 * - 適切なaria属性
 * - キーボードナビゲーション対応
 * - ローディング状態の通知
 * 
 * @returns レビュー一覧コンポーネント
 */
export default function ReviewList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteError, setDeleteError] = useState<string>('');
  const [deleteSuccess, setDeleteSuccess] = useState<boolean>(false);
  
  const { reviews, pagination, isLoading, error } = useReviews({
    page: currentPage,
    limit: 10,
  });
  
  const { deleteReviewAsync, isDeleting } = useReviewMutations();

  const handleEdit = (id: string) => {
    // TODO: 編集機能実装時にルーティングまたはモーダル表示
    console.log('編集:', id);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('このレビューを削除してもよろしいですか？')) {
      return;
    }
    
    try {
      setDeleteError('');
      setDeleteSuccess(false);
      await deleteReviewAsync(id);
      setDeleteSuccess(true);
      setTimeout(() => setDeleteSuccess(false), 3000);
    } catch (err) {
      setDeleteError(extractErrorMessage(err));
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <Alert
        type="error"
        message={extractErrorMessage(error)}
      />
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          レビューがありません
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          商品を購入してレビューを投稿してみましょう。
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {deleteSuccess && (
        <Alert type="success" message="レビューを削除しました" />
      )}
      {deleteError && (
        <Alert type="error" message={deleteError} />
      )}
      
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {pagination?.totalItems ?? 0}件のレビュー
        </p>
      </div>
      
      <div
        className="space-y-4"
        role="feed"
        aria-label="レビュー一覧"
        aria-busy={isDeleting}
      >
        {reviews.map((review, index) => (
          <div
            key={review.id}
            role="article"
            aria-posinset={index + 1}
            aria-setsize={reviews.length}
          >
            <ReviewItem
              review={review}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        ))}
      </div>
      
      {pagination && pagination.totalPages > 1 && (
        <nav
          className="flex items-center justify-center gap-2 mt-8"
          aria-label="ページネーション"
        >
          <button
            type="button"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={!pagination.hasPreviousPage}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="前のページ"
          >
            前へ
          </button>
          
          <div className="flex items-center gap-1">
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  className={`px-4 py-2 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    page === currentPage
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                  }`}
                  aria-label={`${page}ページ目`}
                  aria-current={page === currentPage ? 'page' : undefined}
                >
                  {page}
                </button>
              )
            )}
          </div>
          
          <button
            type="button"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={!pagination.hasNextPage}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="次のページ"
          >
            次へ
          </button>
        </nav>
      )}
    </div>
  );
}
