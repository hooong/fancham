import Link from "next/link";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_GRAND_PRIX } from "@/lib/mockData";

const GP_MY_SCORES: Record<string, number> = {
  "gp-2026-1": 71,
  "gp-2026-2": 47,
};

export default function CalendarPage() {
  return (
    <div>
      <div className="mb-5">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">📅 2026 시즌 캘린더</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">총 24 라운드</p>
      </div>

      <div className="space-y-3">
        {MOCK_GRAND_PRIX.map((gp) => {
          const myScore = GP_MY_SCORES[gp.id];
          const raceDate = new Date(gp.raceStartAt);
          const dateStr = `${raceDate.getMonth() + 1}.${String(raceDate.getDate()).padStart(2, "0")}`;

          return (
            <Link
              key={gp.id}
              href={`/grand-prix/${gp.id}`}
              className="block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:border-gray-600 hover:shadow-sm transition-all"
            >
              <div className="px-4 py-4">
                <div className="flex items-start justify-between">
                  {/* 왼쪽: 라운드 정보 */}
                  <div className="flex items-start gap-3">
                    <div className="text-center min-w-[36px]">
                      <div className="text-xs font-semibold text-gray-400 dark:text-gray-500">R{String(gp.round).padStart(2, "0")}</div>
                      <div className="text-2xl mt-0.5">{gp.countryFlag}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{gp.name}</h3>
                        <StatusBadge status={gp.status} />
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">{gp.circuit}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">{dateStr} (KST)</p>

                      {/* 상태별 추가 정보 */}
                      {gp.status === "COMPLETED" && myScore !== undefined && (
                        <p className="text-xs text-green-600 font-medium mt-1">
                          🏁 내 점수: {myScore}pts
                        </p>
                      )}
                      {gp.status === "OPEN" && (
                        <p className="text-xs text-orange-600 font-medium mt-1">
                          ⏱ 마감까지 2일 14시간
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 오른쪽: 액션 */}
                  <div className="shrink-0 ml-2">
                    {gp.status === "OPEN" && (
                      <Button href={`/grand-prix/${gp.id}/predict`} size="sm">
                        예측하기
                      </Button>
                    )}
                    {gp.status === "COMPLETED" && (
                      <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">결과 보기 →</span>
                    )}
                    {gp.status === "UPCOMING" && (
                      <span className="text-xs text-gray-400 dark:text-gray-500">예정</span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}

        {/* 이후 라운드 */}
        <div className="text-center py-4 text-sm text-gray-400 dark:text-gray-500">
          R07 ~ R24 · 일정 추후 공개
        </div>
      </div>
    </div>
  );
}
