import Link from "next/link";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MOCK_GRAND_PRIX } from "@/lib/mockData";

// 목업용 결과 데이터
const RACE_RESULT = [
  { position: 1, code: "VER", team: "Red Bull", teamColor: "#3671C6" },
  { position: 2, code: "HAM", team: "Ferrari", teamColor: "#E8002D" },
  { position: 3, code: "LEC", team: "Ferrari", teamColor: "#E8002D" },
  { position: 4, code: "NOR", team: "McLaren", teamColor: "#FF8000" },
  { position: 5, code: "RUS", team: "Mercedes", teamColor: "#27F4D2" },
  { position: 6, code: "SAI", team: "Williams", teamColor: "#64C4FF" },
  { position: 7, code: "PIA", team: "McLaren", teamColor: "#FF8000" },
  { position: 8, code: "ALO", team: "Aston Martin", teamColor: "#229971" },
  { position: 9, code: "ANT", team: "Mercedes", teamColor: "#27F4D2" },
  { position: 10, code: "TSU", team: "RB", teamColor: "#6692FF" },
];

const MY_PREDICTION_VS_RESULT = [
  { position: 1, predicted: "VER", actual: "VER", diff: 0, points: 25 },
  { position: 2, predicted: "LEC", actual: "HAM", diff: 2, points: 1.8 },
  { position: 3, predicted: "HAM", actual: "LEC", diff: 1, points: 5.25 },
  { position: 4, predicted: "NOR", actual: "NOR", diff: 0, points: 12 },
  { position: 5, predicted: "RUS", actual: "RUS", diff: 0, points: 10 },
];

const LEAGUE_ROUND_SCORES = [
  { nickname: "이지은", points: 71, rankChange: 1, total: 312 },
  { nickname: "나 (VER팬)", points: 47, rankChange: 0, total: 286 },
  { nickname: "김민수", points: 52, rankChange: -1, total: 240 },
  { nickname: "박준혁", points: null, rankChange: 0, total: 198 },
];

export default function GrandPrixDetailPage({ params }: { params: { id: string } }) {
  const gp = MOCK_GRAND_PRIX.find((g) => g.id === params.id) ?? MOCK_GRAND_PRIX[2];
  const isCompleted = gp.status === "COMPLETED";
  const isOpen = gp.status === "OPEN";

  return (
    <div className="space-y-4">
      {/* 헤더 */}
      <div className="flex items-center gap-2">
        <Link href="/calendar" className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600">
          ← 캘린더
        </Link>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">{gp.countryFlag}</span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Round {gp.round} · {gp.name}</h1>
              <StatusBadge status={gp.status} />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500">{gp.circuit} · 2026.04.05 (일) 15:00 KST</p>
          </div>
        </div>
      </div>

      {/* OPEN 상태 */}
      {isOpen && (
        <>
          {/* 마감 배너 */}
          <Card className="border-orange-200 bg-orange-50">
            <div className="px-5 py-3 flex items-center justify-between">
              <span className="text-sm font-medium text-orange-700">⏱ Final Lap — 2일 14시간 남음</span>
              <span className="text-xs text-orange-600">04.05 14:00 마감</span>
            </div>
          </Card>

          {/* 내 예측 상태 */}
          <Card className="border-amber-200 bg-amber-50">
            <div className="px-5 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-amber-800">⚠️ 아직 예측을 제출하지 않았습니다.</p>
                  <p className="text-xs text-amber-600 mt-0.5">마감 전에 예측을 완료하세요!</p>
                </div>
                <Button href={`/grand-prix/${gp.id}/predict`} size="sm">
                  🏁 예측하기
                </Button>
              </div>
            </div>
          </Card>

          {/* 리그별 예측 현황 */}
          <Card>
            <div className="px-5 py-4">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">F1 광팬 모임 예측 현황 (8명)</h3>
              <div className="space-y-2">
                {["김민수", "이지은", "나", "박준혁", "최수진"].map((name, i) => {
                  const submitted = i !== 2;
                  return (
                    <div key={name} className="flex items-center justify-between py-1">
                      <span className={`text-sm ${name === "나" ? "font-semibold text-gray-900 dark:text-gray-100" : "text-gray-700 dark:text-gray-300 dark:text-gray-600"}`}>
                        {name === "나" ? "나 (VER팬)" : name}
                      </span>
                      {submitted ? (
                        <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">
                          ✅ On the Grid
                        </span>
                      ) : (
                        <span className="text-xs text-amber-600 font-medium bg-amber-50 px-2 py-0.5 rounded-full">
                          ⏳ 미제출
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </>
      )}

      {/* COMPLETED 상태 */}
      {isCompleted && (
        <>
          {/* 탭 */}
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            {["내 결과", "레이스 결과", "리그 현황"].map((tab, i) => (
              <button
                key={tab}
                className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
                  i === 0
                    ? "border-red-600 text-red-600"
                    : "border-transparent text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 내 결과 탭 */}
          <Card>
            <div className="px-5 py-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">🏁 47pts</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500">그룹 내 <span className="font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600">2위</span> / 8명</p>
                </div>
                <div className="text-right text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500">
                  <p>순위 예측: 42pts</p>
                  <p>패스티스트 랩: +5pts</p>
                </div>
              </div>

              {/* 예측 vs 실제 비교 */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-700">
                      <th className="text-left py-2 text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 w-10">순위</th>
                      <th className="text-left py-2 text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">내 예측</th>
                      <th className="text-left py-2 text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">실제 결과</th>
                      <th className="text-right py-2 text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">점수</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MY_PREDICTION_VS_RESULT.map((row) => (
                      <tr key={row.position} className="border-b border-gray-50">
                        <td className="py-2 text-gray-500 dark:text-gray-400 dark:text-gray-500 font-mono">P{row.position}</td>
                        <td className="py-2">
                          <span className={`font-medium ${row.diff === 0 ? "text-green-700" : row.diff === 1 ? "text-amber-600" : "text-red-500"}`}>
                            {row.predicted}
                            {row.diff === 0 && " ✅"}
                            {row.diff === 1 && " △"}
                            {row.diff >= 2 && " ❌"}
                          </span>
                        </td>
                        <td className="py-2 text-gray-700 dark:text-gray-300 dark:text-gray-600 font-medium">{row.actual}</td>
                        <td className="py-2 text-right font-semibold text-gray-900 dark:text-gray-100">+{row.points}pts</td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={3} className="py-2 text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500">패스티스트 랩: VER ✅</td>
                      <td className="py-2 text-right font-semibold text-green-700">+5pts</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          {/* 레이스 결과 (숨긴 탭) */}
          <Card>
            <div className="px-5 py-4">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">🏆 포디엄</h3>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {RACE_RESULT.slice(0, 3).map((r) => (
                  <div key={r.position} className={`text-center p-3 rounded-xl ${r.position === 1 ? "bg-yellow-50 border-2 border-yellow-300" : "bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700"}`}>
                    <p className="text-lg">{r.position === 1 ? "🥇" : r.position === 2 ? "🥈" : "🥉"}</p>
                    <div
                      className="w-8 h-8 rounded-full mx-auto my-1 flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: r.teamColor }}
                    >
                      {r.code.slice(0, 2)}
                    </div>
                    <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{r.code}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">{r.team}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                {RACE_RESULT.slice(3).map((r) => (
                  <div key={r.position} className="flex items-center gap-3 py-1.5 border-b border-gray-50">
                    <span className="text-sm text-gray-400 dark:text-gray-500 font-mono w-6">P{r.position}</span>
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: r.teamColor }}
                    />
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{r.code}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">{r.team}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-sm">⚡</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400 dark:text-gray-500">패스티스트 랩: <span className="font-medium text-gray-900 dark:text-gray-100">VER</span></span>
                </div>
              </div>
            </div>
          </Card>

          {/* 리그 현황 */}
          <Card>
            <div className="px-5 py-4">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">F1 광팬 모임 · 이번 라운드</h3>
              <div className="space-y-2">
                {LEAGUE_ROUND_SCORES.map((member, i) => (
                  <div key={member.nickname} className={`flex items-center justify-between py-2 px-3 rounded-lg ${member.nickname.includes("나") ? "bg-red-50 border border-red-100" : ""}`}>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-400 dark:text-gray-500 w-4">{i + 1}</span>
                      <span className={`text-sm font-medium ${member.nickname.includes("나") ? "text-red-700" : "text-gray-900 dark:text-gray-100"}`}>
                        {member.nickname}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      {member.points !== null ? (
                        <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{member.points}pts</span>
                      ) : (
                        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">DNS</span>
                      )}
                      <span className="text-xs text-gray-400 dark:text-gray-500">총 {member.total}pts</span>
                      {member.rankChange > 0 && <span className="text-xs text-green-600">▲{member.rankChange}</span>}
                      {member.rankChange < 0 && <span className="text-xs text-red-500">▼{Math.abs(member.rankChange)}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
