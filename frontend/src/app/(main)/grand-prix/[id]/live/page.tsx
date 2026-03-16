"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";

const LIVE_DATA = [
  { pos: 1, code: "VER", myPrediction: "VER", match: "exact", points: 25 },
  { pos: 2, code: "HAM", myPrediction: "LEC", match: "moving", points: null },
  { pos: 3, code: "LEC", myPrediction: "HAM", match: "moving", points: null },
  { pos: 4, code: "NOR", myPrediction: "NOR", match: "exact", points: 12 },
  { pos: 5, code: "RUS", myPrediction: "RUS", match: "exact", points: 10 },
  { pos: 6, code: "SAI", myPrediction: "PIA", match: "off", points: 0 },
  { pos: 7, code: "PIA", myPrediction: "SAI", match: "off", points: 0 },
];

const LEAGUE_LIVE = [
  { rank: 1, nickname: "김민수", seasonPts: 240, thisPts: 71, total: 311, trend: "down" },
  { rank: 2, nickname: "나 (VER팬)", seasonPts: 286, thisPts: 68, total: 354, trend: "up", isMe: true },
  { rank: 3, nickname: "이지은", seasonPts: 312, thisPts: 52, total: 364, trend: "up" },
];

export default function LiveDashboardPage() {
  const [activeTab, setActiveTab] = useState<"compare" | "league">("compare");

  return (
    <div className="space-y-4">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 bg-orange-100 text-orange-700 text-xs font-bold px-2.5 py-1 rounded-full">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            LIVE
          </span>
          <div>
            <h1 className="text-sm font-bold text-gray-900 dark:text-gray-100">🇯🇵 일본 GP</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">Lap 34 / 53</p>
          </div>
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
          🔄 자동 업데이트
        </span>
      </div>

      {/* 탭 */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {[
          { id: "compare", label: "내 예측 vs 실제" },
          { id: "league", label: "리그 실시간 순위" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as "compare" | "league")}
            className={`flex-1 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? "border-red-600 text-red-600"
                : "border-transparent text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 내 예측 vs 실제 탭 */}
      {activeTab === "compare" && (
        <>
          <Card>
            <div className="px-5 py-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-700">
                      <th className="text-left py-2 text-xs font-medium text-gray-400 dark:text-gray-500 w-8">순위</th>
                      <th className="text-left py-2 text-xs font-medium text-gray-400 dark:text-gray-500">실제(현재)</th>
                      <th className="text-left py-2 text-xs font-medium text-gray-400 dark:text-gray-500">내 예측</th>
                      <th className="text-right py-2 text-xs font-medium text-gray-400 dark:text-gray-500">점수</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LIVE_DATA.map((row) => (
                      <tr key={row.pos} className="border-b border-gray-50">
                        <td className="py-2 text-gray-400 dark:text-gray-500 font-mono text-xs">P{row.pos}</td>
                        <td className="py-2">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${row.match === "exact" ? "bg-green-500" : "bg-yellow-400"}`} />
                            <span className="font-medium text-gray-900 dark:text-gray-100">{row.code}</span>
                          </div>
                        </td>
                        <td className="py-2">
                          <div className="flex items-center gap-1">
                            <span className={`font-medium ${
                              row.match === "exact" ? "text-green-700" :
                              row.match === "moving" ? "text-amber-600" :
                              "text-red-500"
                            }`}>
                              {row.myPrediction}
                            </span>
                            {row.match === "exact" && <span className="text-xs">✅</span>}
                            {row.match === "moving" && <span className="text-xs">↕️</span>}
                          </div>
                        </td>
                        <td className="py-2 text-right">
                          {row.points !== null ? (
                            <span className="text-sm font-semibold text-green-700">+{row.points}pts</span>
                          ) : (
                            <span className="text-xs text-gray-400 dark:text-gray-500">변동중</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          <div className="bg-red-50 border border-red-100 rounded-xl px-5 py-3 flex items-center justify-between">
            <span className="text-sm text-red-700 font-medium">🔴 현재 예상 점수</span>
            <span className="text-lg font-bold text-red-700">68pts</span>
          </div>
          <p className="text-xs text-center text-gray-400 dark:text-gray-500">레이스 진행 중 · 점수 확정 아님</p>
        </>
      )}

      {/* 리그 실시간 순위 탭 */}
      {activeTab === "league" && (
        <Card>
          <div className="px-5 py-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-3">F1 광팬 모임 · Lap 34 기준</h3>
            <div className="space-y-2">
              {LEAGUE_LIVE.map((member) => (
                <div
                  key={member.nickname}
                  className={`flex items-center justify-between py-2 px-3 rounded-lg ${member.isMe ? "bg-red-50 border border-red-100" : "hover:bg-gray-50 dark:bg-gray-900"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-400 dark:text-gray-500 w-4">{member.rank}</span>
                    <span className={`text-sm font-medium ${member.isMe ? "text-red-700" : "text-gray-900 dark:text-gray-100"}`}>
                      {member.nickname}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">
                    <span>{member.seasonPts}</span>
                    <span className="text-gray-300 dark:text-gray-600">+</span>
                    <span className="text-red-600 font-medium">{member.thisPts}</span>
                    <span className="text-gray-300 dark:text-gray-600">=</span>
                    <span className="font-bold text-gray-900 dark:text-gray-100">{member.total}pts</span>
                    {member.trend === "up" && <span className="text-green-600">▲</span>}
                    {member.trend === "down" && <span className="text-red-400">▼</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
