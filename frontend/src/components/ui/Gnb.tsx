import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Gnb({ isLoggedIn = true }: { isLoggedIn?: boolean }) {
  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-gray-900 dark:text-gray-100 hover:text-red-600 dark:hover:text-red-400 transition-colors"
        >
          <span className="text-lg">🏁</span>
          <span className="hidden sm:block text-sm font-bold tracking-tight">
            Fans&apos; Championship
          </span>
        </Link>

        {isLoggedIn ? (
          <div className="flex items-center gap-1">
            <Link
              href="/calendar"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              📅 캘린더
            </Link>
            <Link
              href="/leagues"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              🏆 리그
            </Link>
            <Link
              href="/leaderboard"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              🌍 리더보드
            </Link>
            <ThemeToggle />
            <Link
              href="/profile"
              className="flex items-center gap-2 ml-1 px-2 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center text-sm font-bold text-red-700 dark:text-red-300">
                V
              </div>
              <span className="hidden sm:block text-sm font-medium">VER팬</span>
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className="px-4 py-1.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            >
              로그인
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
