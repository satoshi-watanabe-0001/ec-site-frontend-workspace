/**
 * @fileoverview Profile edit page
 * @module app/profile/edit/page
 */

import Link from 'next/link';
import ProfileEditForm from '@/components/profile/ProfileEditForm';

/**
 * Profile edit page component
 * 
 * EC-16: Member Profile Edit Screen
 * 
 * Provides a page for users to edit their profile information including:
 * - Name
 * - Phone number
 * - Address (postal code, prefecture, city, street, building)
 * 
 * @returns Profile edit page
 */
export default function ProfileEditPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">ECサイト</h1>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 py-3">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              ホーム
            </Link>
            <Link href="/profile/edit" className="text-blue-600 font-medium">
              プロフィール編集
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProfileEditForm />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2025 ECサイト. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
