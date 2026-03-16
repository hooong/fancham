"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function LeagueCreatePage() {
  const [created, setCreated] = useState(false);
  const [leagueName, setLeagueName] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (created) {
    return (
      <div className="max-w-sm mx-auto pt-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
          <div className="text-4xl mb-3">🎉</div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">리그가 생성되었습니다!</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-1">친구에게 아래 코드를 공유하세요.</p>

          <div className="mt-5 bg-gray-50 dark:bg-gray-900 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-4">
            <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 mb-1">초대 코드</p>
            <p className="text-2xl font-bold font-mono text-gray-900 dark:text-gray-100 tracking-widest">F1-2026-ABCD</p>
          </div>

          <div className="flex gap-2 mt-4">
            <Button
              variant="secondary"
              fullWidth
              onClick={handleCopy}
              className={copied ? "border-green-500 text-green-700" : ""}
            >
              {copied ? "✅ 복사됨" : "코드 복사"}
            </Button>
            <Button variant="secondary" fullWidth>
              링크 공유
            </Button>
          </div>

          <Button href="/leagues/league-2" fullWidth className="mt-3">
            리그로 이동 →
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto">
      <div className="flex items-center gap-2 mb-5">
        <Link href="/leagues" className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600">
          ← 뒤로
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">새 리그 만들기</h1>
      </div>

      <Card>
        <div className="px-5 py-5 space-y-5">
          {/* 리그 이름 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-1.5">리그 이름</label>
            <input
              type="text"
              maxLength={30}
              value={leagueName}
              onChange={(e) => setLeagueName(e.target.value)}
              placeholder="리그 이름 입력 (최대 30자)"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{leagueName.length} / 30</p>
          </div>

          {/* 공개 설정 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-2">공개 설정</label>
            <div className="space-y-2">
              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border-2 border-red-500 bg-red-50">
                <input
                  type="radio"
                  name="visibility"
                  checked={!isPublic}
                  onChange={() => setIsPublic(false)}
                  className="mt-0.5 accent-red-600"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">비공개</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">초대 코드로만 참가 가능</p>
                </div>
              </label>
              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:border-gray-600">
                <input
                  type="radio"
                  name="visibility"
                  checked={isPublic}
                  onChange={() => setIsPublic(true)}
                  className="mt-0.5 accent-red-600"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">공개</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">검색 및 자유 참가 가능</p>
                </div>
              </label>
            </div>
          </div>

          {/* 시즌 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-1.5">시즌</label>
            <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900">
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">2026 시즌</span>
              <span className="ml-auto text-xs text-gray-400 dark:text-gray-500">현재 진행 중</span>
            </div>
          </div>

          <Button
            fullWidth
            disabled={leagueName.length < 2}
            onClick={() => setCreated(true)}
          >
            리그 만들기
          </Button>
        </div>
      </Card>
    </div>
  );
}
