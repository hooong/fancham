import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MOCK_LEAGUES } from "@/lib/mockData";

export default function LeaguesPage() {
  return (
    <div className="space-y-4">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">🏆 내 리그</h1>
        <Button href="/leagues/create" size="sm">
          + 리그 만들기
        </Button>
      </div>

      {/* 리그 목록 */}
      {MOCK_LEAGUES.length > 0 ? (
        <div className="space-y-3">
          {MOCK_LEAGUES.map((league) => (
            <Link key={league.id} href={`/leagues/${league.id}`} className="block">
              <Card hover>
                <div className="px-5 py-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{league.name}</h3>
                        {league.myRank === 1 && (
                          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-medium">
                            👑 Championship Leader
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">
                        {league.memberCount}명 · {league.season} 시즌 · {league.isPublic ? "공개" : "비공개"}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
                        {league.myRank}위 / {league.memberCount}명
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">{league.myPoints?.toLocaleString()}pts</p>
                    </div>
                  </div>

                  {/* 다음 GP 예측 현황 */}
                  <div className={`mt-3 flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-lg w-fit ${
                    league.id === "league-1"
                      ? "bg-green-50 text-green-700"
                      : "bg-amber-50 text-amber-700"
                  }`}>
                    {league.id === "league-1" ? (
                      <>✅ 일본 GP 예측 완료</>
                    ) : (
                      <>⚠️ 일본 GP 예측 미완료</>
                    )}
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card>
          <div className="px-5 py-10 text-center">
            <p className="text-4xl mb-3">🏆</p>
            <p className="text-gray-600 dark:text-gray-400 dark:text-gray-500 font-medium">아직 참가한 리그가 없습니다.</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">리그를 만들거나 초대 코드로 참가하세요.</p>
          </div>
        </Card>
      )}

      {/* 초대 코드로 참가 */}
      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-4">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-2">초대 코드가 있으신가요?</h3>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="예: F1-2026-ABCD"
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            readOnly
          />
          <Button variant="secondary" size="sm">
            참가하기
          </Button>
        </div>
      </div>
    </div>
  );
}
