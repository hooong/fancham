import Link from "next/link";

const tabs = [
  { href: "/", label: "홈", icon: "🏠" },
  { href: "/calendar", label: "캘린더", icon: "📅" },
  { href: "/leagues", label: "리그", icon: "🏆" },
  { href: "/profile", label: "내 정보", icon: "👤" },
];

export function BottomTabBar({ active }: { active?: string }) {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 md:hidden">
      <div className="grid grid-cols-4 h-16">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center justify-center gap-0.5 text-xs transition-colors ${
              active === tab.href
                ? "text-red-600 dark:text-red-400 font-semibold"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span>{tab.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
