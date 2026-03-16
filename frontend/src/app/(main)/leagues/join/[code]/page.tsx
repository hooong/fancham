"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function LeagueJoinPage({ params }: { params: { code: string } }) {
  const [joined, setJoined] = useState(false);

  const leagueInfo = {
    name: "F1 광팬 모임",
    memberCount: 8,
    season: 2026,
    ownerNickname: "김민수",
  };

  if (joined) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="text-4xl mb-3">🎉</div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">리그에 참가했습니다!</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-1">{leagueInfo.name}에 오신 것을 환영합니다.</p>
        <Button href="/leagues/league-1" className="mt-6">
          리그 바로 가기 →
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto pt-8">
      <div className="flex items-center gap-2 mb-5">
        <Link href="/leagues" className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600">
          ← 취소
        </Link>
      </div>

      <Card>
        <div className="px-5 py-6 text-center">
          <div className="text-3xl mb-3">🏆</div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">리그 초대</h2>
          <div className="mt-4 bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{leagueInfo.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-1">
              {leagueInfo.memberCount}명 참가 중 · {leagueInfo.season} 시즌
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">주최: {leagueInfo.ownerNickname}</p>
          </div>

          <div className="mt-4 bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2">
            <span className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">초대 코드: </span>
            <span className="text-sm font-mono font-bold text-gray-800 dark:text-gray-200">{params.code}</span>
          </div>

          <div className="flex gap-2 mt-5">
            <Button variant="secondary" href="/leagues" className="flex-1">
              취소
            </Button>
            <Button className="flex-1" onClick={() => setJoined(true)}>
              참가하기
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
