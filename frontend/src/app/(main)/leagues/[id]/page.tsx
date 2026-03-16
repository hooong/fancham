"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MOCK_LEAGUE_MEMBERS, MOCK_ROUND_SCORES } from "@/lib/mockData";

type Tab = "season" | "rounds" | "compare";

const COMPARE_DATA = [
  { pos: 1, lee: "VER", me: "VER", kim: "VER" },
  { pos: 2, lee: "HAM", me: "LEC", kim: "HAM" },
  { pos: 3, lee: "LEC", me: "HAM", kim: "NOR" },
  { pos: 4, lee: "NOR", me: "NOR", kim: "LEC" },
  { pos: 5, lee: "RUS", me: "RUS", kim: "RUS" },
];

const ACTUAL = ["VER", "HAM", "LEC", "NOR", "RUS"];

export default function LeagueDetailPage() {
  const [activeTab, setActiveTab] = useState<Tab>("season");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const rounds = ["R01 호주", "R02 중국", "R03 일본"];
  const nicknames = Object.keys(MOCK_ROUND_SCORES);

  return (
    <div className="space-y-4">
      {/* 헤더 */}
      <div className="flex items-center gap-2">
        <Link href="/leagues" className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600">
          ← 리그 목록
        </Link>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">🏆 F1 광팬 모임</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500">8명 · 2026 시즌 · 비공개</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleCopy}
            className={copied ? "border-green-500 text-green-700" : ""}
          >
            {copied ? "✅ 복사됨" : "초대"}
          </Button>
          <Button variant="ghost" size="sm">
            ⚙️
          </Button>
        </div>
      </div>

      {/* 탭 */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {[
          { id: "season", label: "시즌 순위" },
          { id: "rounds", label: "라운드별" },
          { id: "compare", label: "예측 비교" },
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

      {/* 시즌 순위 탭 */}
      {activeTab === "season" && (
        <Card>
          <div className="px-5 py-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-3">2026 시즌 누적 순위</h3>
            <div className="space-y-2">
              {MOCK_LEAGUE_MEMBERS.map((member) => {
                const isMe = member.nickname === "나 (VER팬)";
                return (
                  <div
                    key={member.userId}
                    className={`flex items-center justify-between py-2 px-3 rounded-lg ${isMe ? "bg-red-50 border border-red-100" : "hover:bg-gray-50 dark:bg-gray-900"}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-medium w-5 ${member.rank === 1 ? "text-yellow-500" : "text-gray-400 dark:text-gray-500"}`}>
                        {member.rank === 1 ? "👑" : member.rank}
                      </span>
                      <span className={`text-sm font-medium ${isMe ? "text-red-700" : "text-gray-900 dark:text-gray-100"}`}>
                        {member.nickname}
                      </span>
                      {member.dnsCount > 0 && (
                        <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">
                          DNS {member.dnsCount}회
                        </span>
                      )}
                    </div>
                    <span className={`text-sm font-bold ${isMe ? "text-red-700" : "text-gray-900 dark:text-gray-100"}`}>
                      {member.totalPoints}pts
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {/* 라운드별 탭 */}
      {activeTab === "rounds" && (
        <Card>
          <div className="px-5 py-4 overflow-x-auto">
            <table className="w-full text-sm min-w-[400px]">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left py-2 text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 pr-3">닉네임</th>
                  {rounds.map((r) => (
                    <th key={r} className="text-center py-2 text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500 px-2">{r}</th>
                  ))}
                  <th className="text-right py-2 text-xs font-medium text-gray-900 dark:text-gray-100">합계</th>
                </tr>
              </thead>
              <tbody>
                {nicknames.map((nickname) => {
                  const scores = MOCK_ROUND_SCORES[nickname];
                  const total = Object.values(scores).reduce(
                    (sum: number, v) => sum + (v === "DNS" ? 0 : (v as number)),
                    0
                  );
                  const isMe = nickname === "나 (VER팬)";
                  return (
                    <tr key={nickname} className={`border-b border-gray-50 ${isMe ? "bg-red-50" : ""}`}>
                      <td className={`py-2 pr-3 font-medium text-sm ${isMe ? "text-red-700" : "text-gray-900 dark:text-gray-100"}`}>
                        {nickname}
                      </td>
                      {["R01", "R02", "R03"].map((r) => (
                        <td key={r} className="py-2 px-2 text-center">
                          {scores[r] === "DNS" ? (
                            <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">DNS</span>
                          ) : (
                            <span className="text-sm text-gray-700 dark:text-gray-300 dark:text-gray-600">{scores[r]}</span>
                          )}
                        </td>
                      ))}
                      <td className={`py-2 text-right font-bold text-sm ${isMe ? "text-red-700" : "text-gray-900 dark:text-gray-100"}`}>
                        {total}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* 예측 비교 탭 */}
      {activeTab === "compare" && (
        <>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 dark:text-gray-600">라운드 선택</label>
            <select className="flex-1 px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
              <option>R03 일본 GP</option>
              <option>R02 중국 GP</option>
              <option>R01 호주 GP</option>
            </select>
          </div>

          <Card>
            <div className="px-5 py-4 overflow-x-auto">
              <table className="w-full text-sm min-w-[360px]">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <th className="text-left py-2 text-xs font-medium text-gray-400 dark:text-gray-500 w-10">순위</th>
                    <th className="text-center py-2 text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">이지은</th>
                    <th className="text-center py-2 text-xs font-medium text-red-700 font-semibold">나 (VER팬)</th>
                    <th className="text-center py-2 text-xs font-medium text-gray-500 dark:text-gray-400 dark:text-gray-500">김민수</th>
                    <th className="text-center py-2 text-xs font-medium text-green-600">실제</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_DATA.map((row) => (
                    <tr key={row.pos} className="border-b border-gray-50">
                      <td className="py-2 text-gray-400 dark:text-gray-500 font-mono text-xs">P{row.pos}</td>
                      <td className={`py-2 text-center font-medium ${row.lee === ACTUAL[row.pos - 1] ? "text-green-700" : "text-gray-700 dark:text-gray-300 dark:text-gray-600"}`}>
                        {row.lee}
                      </td>
                      <td className={`py-2 text-center font-medium ${row.me === ACTUAL[row.pos - 1] ? "text-green-700" : "text-gray-700 dark:text-gray-300 dark:text-gray-600"}`}>
                        {row.me}
                      </td>
                      <td className={`py-2 text-center font-medium ${row.kim === ACTUAL[row.pos - 1] ? "text-green-700" : "text-gray-700 dark:text-gray-300 dark:text-gray-600"}`}>
                        {row.kim}
                      </td>
                      <td className="py-2 text-center font-bold text-gray-900 dark:text-gray-100">{ACTUAL[row.pos - 1]}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={4} className="py-2 text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">박준혁</td>
                    <td className="py-2 text-center">
                      <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">DNS</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
