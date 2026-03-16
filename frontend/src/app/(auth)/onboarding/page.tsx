"use client";

import { useState } from "react";
import { MOCK_DRIVERS } from "@/lib/mockData";
import { Button } from "@/components/ui/Button";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [nickname, setNickname] = useState("");
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* 진행 표시 */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? "bg-red-600 text-white" : "bg-gray-200 text-gray-500 dark:text-gray-400 dark:text-gray-500"}`}>
              1
            </div>
            <span className={`text-sm ${step === 1 ? "font-semibold text-gray-900 dark:text-gray-100" : "text-gray-400 dark:text-gray-500"}`}>닉네임 설정</span>
          </div>
          <div className={`flex-1 h-0.5 ${step >= 2 ? "bg-red-600" : "bg-gray-200"}`} />
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? "bg-red-600 text-white" : "bg-gray-200 text-gray-500 dark:text-gray-400 dark:text-gray-500"}`}>
              2
            </div>
            <span className={`text-sm ${step === 2 ? "font-semibold text-gray-900 dark:text-gray-100" : "text-gray-400 dark:text-gray-500"}`}>드라이버 선택</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          {step === 1 ? (
            <>
              <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">챔피언십 닉네임 설정</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mb-5">경쟁에서 사용할 닉네임을 정해주세요.</p>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 dark:text-gray-600">닉네임</label>
                <input
                  type="text"
                  maxLength={12}
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="닉네임 입력 (최대 12자)"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                {nickname.length > 0 && (
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    ✓ 사용 가능한 닉네임입니다.
                  </p>
                )}
              </div>

              <Button
                fullWidth
                className="mt-5"
                disabled={nickname.length < 2}
                onClick={() => setStep(2)}
              >
                다음 →
              </Button>
            </>
          ) : (
            <>
              <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">응원 드라이버 선택</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mb-1">선택 사항 · 프로필에 표시됩니다.</p>

              <div className="grid grid-cols-4 gap-2 mt-4 max-h-64 overflow-y-auto">
                {MOCK_DRIVERS.map((driver) => (
                  <button
                    key={driver.id}
                    onClick={() => setSelectedDriverId(driver.id === selectedDriverId ? null : driver.id)}
                    className={`flex flex-col items-center p-2 rounded-xl border-2 transition-all text-xs ${
                      selectedDriverId === driver.id
                        ? "border-red-500 bg-red-50"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold mb-1"
                      style={{ backgroundColor: driver.teamColor }}
                    >
                      {driver.code.slice(0, 2)}
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">{driver.code}</span>
                    <span className="text-gray-400 dark:text-gray-500">#{driver.number}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-2 mt-5">
                <Button variant="secondary" onClick={() => setStep(1)} className="flex-1">
                  ← 뒤로
                </Button>
                <Button href="/" className="flex-1">
                  완료 →
                </Button>
              </div>
              <Button variant="ghost" href="/" fullWidth className="mt-2 text-gray-500 dark:text-gray-400 dark:text-gray-500">
                건너뛰기
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
