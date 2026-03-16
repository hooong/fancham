"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

type Tab = "history" | "stats";

const PREDICTION_HISTORY = [
  {
    round: 3,
    flag: "🇯🇵",
    name: "일본 GP",
    points: 47,
    predictions: [
      { pos: "P1", code: "VER", correct: true },
      { pos: "P2", code: "LEC", correct: false },
      { pos: "P3", code: "HAM", correct: false },
    ],
    fastestLap: { code: "VER", correct: true },
    grandPrixId: "gp-2026-3",
  },
  {
    round: 2,
    flag: "🇨🇳",
    name: "중국 GP",
    points: 68,
    predictions: [
      { pos: "P1", code: "VER", correct: true },
      { pos: "P2", code: "HAM", correct: true },
      { pos: "P3", code: "LEC", correct: true },
    ],
    fastestLap: { code: "NOR", correct: false },
    grandPrixId: "gp-2026-2",
  },
  {
    round: 1,
    flag: "🇦🇺",
    name: "호주 GP",
    points: 71,
    predictions: [
      { pos: "P1", code: "VER", correct: true },
      { pos: "P2", code: "LEC", correct: true },
      { pos: "P3", code: "NOR", correct: true },
    ],
    fastestLap: { code: "VER", correct: true },
    grandPrixId: "gp-2026-1",
  },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>("history");
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="space-y-4">
      {/* 프로필 카드 */}
      <Card>
        <div className="px-5 py-5">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center text-2xl font-bold text-red-700">
                V
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">VER팬</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 flex items-center gap-1 mt-0.5">
                  <span>🏎️</span>
                  <span>Max Verstappen · Red Bull Racing</span>
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">가입: 2026.01.15 · 참가 리그 2개</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setIsEditing(!isEditing)}>
              편집
            </Button>
          </div>
        </div>
      </Card>

      {/* 시즌 요약 */}
      <Card>
        <div className="px-5 py-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-3">📊 시즌 요약 · 2026</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">286pts</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">시즌 누적</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">#234</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">글로벌 순위</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">3 / 24</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">참가 라운드</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">95.3pts</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">GP당 평균</p>
            </div>
          </div>
        </div>
      </Card>

      {/* 탭 */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {[
          { id: "history", label: "예측 이력" },
          { id: "stats", label: "통계" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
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

      {/* 예측 이력 탭 */}
      {activeTab === "history" && (
        <div className="space-y-3">
          {PREDICTION_HISTORY.map((gp) => (
            <Card key={gp.round}>
              <div className="px-5 py-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{gp.flag}</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">R0{gp.round} {gp.name}</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-0.5">{gp.points}pts</p>
                    </div>
                  </div>
                  <Link href={`/grand-prix/${gp.grandPrixId}`} className="text-xs text-red-600 hover:text-red-700 font-medium">
                    상세 보기 →
                  </Link>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {gp.predictions.map((p) => (
                    <span
                      key={p.pos}
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        p.correct ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                      }`}
                    >
                      {p.pos}: {p.code} {p.correct ? "✅" : "❌"}
                    </span>
                  ))}
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      gp.fastestLap.correct ? "bg-purple-100 text-purple-700" : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    ⚡ {gp.fastestLap.code} {gp.fastestLap.correct ? "✅" : "❌"}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* 통계 탭 */}
      {activeTab === "stats" && (
        <Card>
          <div className="px-5 py-4 space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600">예측 적중률</h3>

            {[
              { label: "P1 예측 적중률", value: 67, note: "2 / 3회" },
              { label: "TOP3 평균 적중률", value: 78, note: "평균" },
              { label: "패스티스트 랩 적중률", value: 67, note: "2 / 3회" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700 dark:text-gray-300 dark:text-gray-600">{stat.label}</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{stat.value}% <span className="font-normal text-gray-400 dark:text-gray-500 text-xs">({stat.note})</span></span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full transition-all"
                    style={{ width: `${stat.value}%` }}
                  />
                </div>
              </div>
            ))}

            <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-3">가장 많이 예측한 P1 드라이버</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  VE
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-gray-100">Max Verstappen (VER)</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">3회 예측 · 3회 적중</p>
                </div>
                <span className="ml-auto text-sm font-bold text-green-600">100%</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* 로그아웃 */}
      <div className="border-t border-gray-100 dark:border-gray-700 pt-2">
        <button className="w-full py-3 text-sm text-red-600 hover:text-red-700 font-medium">
          로그아웃
        </button>
      </div>
    </div>
  );
}
