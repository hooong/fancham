import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_GRAND_PRIX, MOCK_LEAGUES } from "@/lib/mockData";

export default function DashboardPage() {
  const nextGp = MOCK_GRAND_PRIX.find((gp) => gp.status === "OPEN");
  const lastCompletedGp = [...MOCK_GRAND_PRIX].reverse().find((gp) => gp.status === "COMPLETED");

  return (
    <div className="space-y-4">
      {/* 인사 */}
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          안녕하세요, VER팬 님 👋
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">2026 시즌 · 3라운드 진행 중</p>
      </div>

      {/* 다음 레이스 카드 */}
      {nextGp && (
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-br from-red-600 to-red-700 px-5 py-4 text-white">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider opacity-80">NEXT RACE</span>
              <StatusBadge status={nextGp.status} className="bg-white dark:bg-gray-800/20 text-white border-white/30" />
            </div>
            <h2 className="text-lg font-bold mt-1">
              {nextGp.countryFlag} Round {nextGp.round} · {nextGp.name}
            </h2>
            <p className="text-sm opacity-80 mt-0.5">{nextGp.circuit} · 2026.04.05 (일) 15:00 KST</p>
          </div>
          <div className="px-5 py-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm text-orange-600 font-medium">⏱ Final Lap — 예측 마감까지 2일 14시간</span>
            </div>
            <div className="flex gap-2">
              <Button href={`/grand-prix/${nextGp.id}/predict`} fullWidth>
                🏁 예측하러 가기
              </Button>
              <Button href={`/grand-prix/${nextGp.id}`} variant="secondary">
                상세
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* 내 리그 현황 */}
      <Card>
        <div className="px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">🏆 내 리그 현황</h3>
            <Link href="/leagues" className="text-sm text-red-600 hover:text-red-700 font-medium">
              전체 보기 →
            </Link>
          </div>
          <div className="space-y-3">
            {MOCK_LEAGUES.map((league) => (
              <Link
                key={league.id}
                href={`/leagues/${league.id}`}
                className="flex items-center justify-between py-2 hover:bg-gray-50 dark:bg-gray-900 rounded-lg px-2 -mx-2 transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{league.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">{league.memberCount}명 참가</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
                    {league.myRank === 1 ? "👑" : ""} {league.myRank}위 / {league.memberCount}명
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">{league.myPoints?.toLocaleString()}pts</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Card>

      {/* 최근 GP 결과 */}
      {lastCompletedGp && (
        <Card>
          <div className="px-5 py-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">📊 최근 그랑프리 결과</h3>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {lastCompletedGp.countryFlag} Round {lastCompletedGp.round} · {lastCompletedGp.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">47pts</span> 획득 ·{" "}
                  <span className="text-green-600 font-medium">그룹 내 2위</span>
                </p>
              </div>
              <Button href={`/grand-prix/${lastCompletedGp.id}`} variant="secondary" size="sm">
                결과 보기
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* 글로벌 순위 */}
      <Card>
        <div className="px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">🌍 글로벌 순위</h3>
            <Link href="/leaderboard" className="text-sm text-red-600 hover:text-red-700 font-medium">
              전체 순위 →
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">#234</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">글로벌 순위</p>
            </div>
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">286</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">시즌 누적 pts</p>
            </div>
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">상위 22%</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">전체 1,024명</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
