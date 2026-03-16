import { Card } from "@/components/ui/Card";

const TOP_USERS = [
  { rank: 1, nickname: "Verstappen_Fan_KR", points: 542, medal: "🥇" },
  { rank: 2, nickname: "F1_Fanatic_2026", points: 511, medal: "🥈" },
  { rank: 3, nickname: "RedBull_Army", points: 498, medal: "🥉" },
  { rank: 4, nickname: "LH44_Forever", points: 487, medal: null },
  { rank: 5, nickname: "SuzukaMaster", points: 475, medal: null },
  { rank: 6, nickname: "Tifosi_2026", points: 461, medal: null },
  { rank: 7, nickname: "McLarenFan", points: 449, medal: null },
  { rank: 8, nickname: "HamiltonF1", points: 438, medal: null },
  { rank: 9, nickname: "F1Korea", points: 425, medal: null },
  { rank: 10, nickname: "GrandPrix_KR", points: 411, medal: null },
];

const MY_RANK = 234;
const MY_POINTS = 286;
const TOTAL_USERS = 1024;
const MY_PERCENTILE = Math.round((1 - (MY_RANK / TOTAL_USERS)) * 100);

const NEAR_USERS = [
  { rank: 232, nickname: "SomeUser", points: 289 },
  { rank: 233, nickname: "AnotherUser", points: 287 },
  { rank: MY_RANK, nickname: "나 (VER팬)", points: MY_POINTS, isMe: true },
  { rank: 235, nickname: "NextUser", points: 285 },
  { rank: 236, nickname: "BelowUser", points: 281 },
];

export default function LeaderboardPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">🌍 글로벌 리더보드</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">2026 시즌 · 전체 {TOTAL_USERS.toLocaleString()}명 참가</p>
      </div>

      {/* 내 순위 카드 */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-4 text-white">
        <p className="text-xs font-semibold opacity-80 mb-1">나의 현재 순위</p>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-3xl font-bold"># {MY_RANK.toLocaleString()}</p>
            <p className="text-sm opacity-80 mt-0.5">{MY_POINTS}pts · 상위 {MY_PERCENTILE}%</p>
          </div>
          <div className="text-right text-sm opacity-80">
            <p>{TOTAL_USERS.toLocaleString()}명 중</p>
          </div>
        </div>
      </div>

      {/* 전체 순위 */}
      <Card>
        <div className="px-5 py-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-3">전체 순위</h3>
          <div className="space-y-1">
            {TOP_USERS.map((user) => (
              <div key={user.rank} className="flex items-center justify-between py-2 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <span className="text-sm w-7 text-center">
                    {user.medal ?? <span className="text-gray-400 dark:text-gray-500 font-mono text-xs">{user.rank}</span>}
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.nickname}</span>
                </div>
                <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{user.points.toLocaleString()}pts</span>
              </div>
            ))}
          </div>

          {/* 내 위치로 점프 */}
          <div className="py-3 text-center border-b border-dashed border-gray-200 dark:border-gray-700">
            <span className="text-xs text-gray-400 dark:text-gray-500">· · · {MY_RANK - 10}위 ~ {MY_RANK - 1}위 · · ·</span>
          </div>

          {/* 내 주변 순위 */}
          <div className="space-y-1 mt-1">
            {NEAR_USERS.map((user) => (
              <div
                key={user.rank}
                className={`flex items-center justify-between py-2 px-2 rounded-lg ${user.isMe ? "bg-red-50 border border-red-100" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-sm w-7 font-mono ${user.isMe ? "text-red-600 font-bold" : "text-gray-400 dark:text-gray-500"} text-center`}>
                    {user.rank}
                  </span>
                  <span className={`text-sm font-medium ${user.isMe ? "text-red-700 font-semibold" : "text-gray-700 dark:text-gray-300 dark:text-gray-600"}`}>
                    {user.isMe && "▶ "}{user.nickname}
                  </span>
                </div>
                <span className={`text-sm font-bold ${user.isMe ? "text-red-700" : "text-gray-700 dark:text-gray-300 dark:text-gray-600"}`}>
                  {user.points.toLocaleString()}pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* 페이지네이션 */}
      <div className="flex items-center justify-center gap-2">
        <button className="px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600 border border-gray-200 dark:border-gray-700 rounded-lg">
          ← 이전
        </button>
        {[1, 2, 3].map((p) => (
          <button
            key={p}
            className={`w-8 h-8 text-sm rounded-lg ${p === 1 ? "bg-red-600 text-white font-bold" : "text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:bg-gray-700"}`}
          >
            {p}
          </button>
        ))}
        <span className="text-gray-400 dark:text-gray-500 text-sm">...</span>
        <button className="w-8 h-8 text-sm rounded-lg text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:bg-gray-700">21</button>
        <button className="px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600 border border-gray-200 dark:border-gray-700 rounded-lg">
          다음 →
        </button>
      </div>
    </div>
  );
}
