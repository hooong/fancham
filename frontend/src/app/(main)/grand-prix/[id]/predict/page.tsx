"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DndContext,
  DragOverlay,
  DragStartEvent,
  DragEndEvent,
  useDraggable,
  useDroppable,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { MOCK_DRIVERS } from "@/lib/mockData";
import { Button } from "@/components/ui/Button";
import type { Driver } from "@/types";

// ────────────────────────────────────────────
// 드래그 ID 형식
//   풀에서 드래그   →  "pool:{driverId}"
//   슬롯에서 드래그 →  "slot:{position}"   (position: 0-based)
//
// 드롭 대상 ID
//   슬롯       →  "slot:{position}"
//   풀 영역    →  "pool"
// ────────────────────────────────────────────

type Slots = (Driver | null)[];
type Step = "rank" | "fastest" | "complete";

// ────────────────────────────────────────────
// 드라이버 카드 (드래그 가능)
// ────────────────────────────────────────────
function DraggableDriverCard({
  driver,
  dragId,
  size = "md",
}: {
  driver: Driver;
  dragId: string;
  size?: "sm" | "md";
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: dragId,
    data: { driver },
  });
  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.3 : 1,
    touchAction: "none",
  };

  if (size === "sm") {
    return (
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className="flex flex-col items-center p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500 rounded-lg cursor-grab active:cursor-grabbing select-none"
      >
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold mb-1"
          style={{ backgroundColor: driver.teamColor }}
        >
          {driver.code.slice(0, 2)}
        </div>
        <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">{driver.code}</span>
        <span className="text-xs text-gray-400 dark:text-gray-500">#{driver.number}</span>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg cursor-grab active:cursor-grabbing select-none w-full"
    >
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
        style={{ backgroundColor: driver.teamColor }}
      >
        {driver.code[0]}
      </div>
      <span className="text-sm font-medium text-gray-900 dark:text-gray-100 flex-1">{driver.code}</span>
      <span className="text-xs text-gray-400 dark:text-gray-500">{driver.name.split(" ").pop()}</span>
    </div>
  );
}

// ────────────────────────────────────────────
// 슬롯 (드롭 가능 + 드래그 가능)
// ────────────────────────────────────────────
function RankSlot({
  position,
  driver,
  onRemove,
}: {
  position: number; // 0-based
  driver: Driver | null;
  onRemove: (position: number) => void;
}) {
  const { isOver, setNodeRef: setDropRef } = useDroppable({ id: `slot:${position}` });

  return (
    <div
      ref={setDropRef}
      className={`flex items-center gap-2 rounded-lg border-2 transition-colors h-10 pr-2 ${
        isOver
          ? "border-red-400 bg-red-50"
          : driver
          ? "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
          : "border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900"
      }`}
    >
      {/* 포지션 번호 */}
      <span className="text-xs font-mono text-gray-400 dark:text-gray-500 w-9 text-center shrink-0">
        P{position + 1}
      </span>

      {/* 드라이버 또는 빈 슬롯 */}
      {driver ? (
        <DraggableDriverCard driver={driver} dragId={`slot:${position}`} size="md" />
      ) : (
        <span className="text-xs text-gray-300 dark:text-gray-600 select-none">드라이버를 여기에 놓으세요</span>
      )}

      {/* 제거 버튼 */}
      {driver && (
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onRemove(position)}
          className="ml-auto text-gray-300 dark:text-gray-600 hover:text-red-500 text-base leading-none shrink-0 px-1"
        >
          ✕
        </button>
      )}
    </div>
  );
}

// ────────────────────────────────────────────
// 풀 드롭 영역
// ────────────────────────────────────────────
function DroppablePool({ children }: { children: React.ReactNode }) {
  const { isOver, setNodeRef } = useDroppable({ id: "pool" });
  return (
    <div
      ref={setNodeRef}
      className={`rounded-xl border-2 transition-colors p-3 ${
        isOver ? "border-blue-400 bg-blue-50" : "border-transparent"
      }`}
    >
      {children}
    </div>
  );
}

// ────────────────────────────────────────────
// 드래그 오버레이 (고스트 카드)
// ────────────────────────────────────────────
function DragGhost({ driver }: { driver: Driver }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 border-2 border-red-400 rounded-lg shadow-xl opacity-95 pointer-events-none">
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
        style={{ backgroundColor: driver.teamColor }}
      >
        {driver.code[0]}
      </div>
      <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{driver.code}</span>
    </div>
  );
}

// ────────────────────────────────────────────
// 메인 페이지
// ────────────────────────────────────────────
export default function PredictPage({ params }: { params: { id: string } }) {
  const [slots, setSlots] = useState<Slots>(Array(20).fill(null));
  const [fastestLapDriver, setFastestLapDriver] = useState<Driver | null>(null);
  const [step, setStep] = useState<Step>("rank");
  const [draggingDriver, setDraggingDriver] = useState<Driver | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const filledCount = slots.filter(Boolean).length;

  // 풀: 슬롯에 없는 드라이버
  const poolDrivers = MOCK_DRIVERS.filter((d) => !slots.find((s) => s?.id === d.id));

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } })
  );

  // ── 드래그 시작
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const idStr = String(active.id);

    if (idStr.startsWith("pool:")) {
      const driverId = idStr.replace("pool:", "");
      setDraggingDriver(MOCK_DRIVERS.find((d) => d.id === driverId) ?? null);
    } else if (idStr.startsWith("slot:")) {
      const pos = parseInt(idStr.replace("slot:", ""), 10);
      setDraggingDriver(slots[pos] ?? null);
    }
  };

  // ── 드래그 종료
  const handleDragEnd = (event: DragEndEvent) => {
    setDraggingDriver(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    setSlots((prev) => {
      const next = [...prev];

      // 어디서 드래그했는지 파악
      let draggedDriver: Driver | null = null;
      let fromSlotPos: number | null = null;

      if (activeId.startsWith("pool:")) {
        const driverId = activeId.replace("pool:", "");
        draggedDriver = MOCK_DRIVERS.find((d) => d.id === driverId) ?? null;
      } else if (activeId.startsWith("slot:")) {
        fromSlotPos = parseInt(activeId.replace("slot:", ""), 10);
        draggedDriver = prev[fromSlotPos];
      }

      if (!draggedDriver) return prev;

      // 풀로 드롭 (슬롯 → 풀)
      if (overId === "pool") {
        if (fromSlotPos !== null) {
          next[fromSlotPos] = null;
        }
        return next;
      }

      // 슬롯으로 드롭
      if (overId.startsWith("slot:")) {
        const toPos = parseInt(overId.replace("slot:", ""), 10);
        const existingDriver = prev[toPos];

        // 슬롯 → 슬롯 (스왑)
        if (fromSlotPos !== null) {
          next[toPos] = draggedDriver;
          next[fromSlotPos] = existingDriver; // null이거나 기존 드라이버
        } else {
          // 풀 → 슬롯
          // 이미 그 드라이버가 다른 슬롯에 있으면 제거 (중복 방지)
          const dupPos = next.findIndex((s) => s?.id === draggedDriver!.id);
          if (dupPos >= 0) next[dupPos] = null;

          // 슬롯에 기존 드라이버가 있으면 → 풀로 (슬롯을 null로)
          next[toPos] = draggedDriver;
          if (existingDriver && dupPos < 0) {
            // existingDriver는 자동으로 풀로 돌아감 (슬롯에서 제거됨)
          }
        }

        return next;
      }

      return prev;
    });
  };

  // 슬롯 제거 → 해당 위치 null 유지
  const handleRemove = (position: number) => {
    setSlots((prev) => {
      const next = [...prev];
      next[position] = null;
      return next;
    });
  };

  // ── 완료 화면
  if (step === "complete") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="text-5xl mb-4">🏁</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">On the Grid!</h1>
        <p className="text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-2">일본 GP 예측이 완료되었습니다.</p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">레이스까지 2일 14시간 남았습니다.</p>

        <div className="mt-6 w-full max-w-sm bg-gray-50 dark:bg-gray-900 rounded-xl p-4 text-left">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 dark:text-gray-600 mb-2">내 예측 요약</h3>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {slots.slice(0, 5).map((d, i) =>
              d ? (
                <span key={i} className="text-xs font-medium text-gray-700 dark:text-gray-300 dark:text-gray-600 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-2 py-0.5">
                  P{i + 1} {d.code}
                </span>
              ) : (
                <span key={i} className="text-xs text-gray-300 dark:text-gray-600 bg-white dark:bg-gray-800 border border-dashed border-gray-200 dark:border-gray-700 rounded px-2 py-0.5">
                  P{i + 1} —
                </span>
              )
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">
            패스티스트 랩: <span className="font-medium text-gray-700 dark:text-gray-300 dark:text-gray-600">{fastestLapDriver?.code ?? "—"}</span>
          </p>
        </div>

        <div className="flex gap-3 mt-6 w-full max-w-sm">
          <Button variant="secondary" onClick={() => setStep("rank")} className="flex-1">
            예측 수정
          </Button>
          <Button href="/" className="flex-1">
            메인으로
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <Link href={`/grand-prix/${params.id}`} className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:text-gray-600">
          ← 취소
        </Link>
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">🇯🇵 일본 GP 예측</p>
          <p className="text-xs text-orange-600">⏱ 마감까지 2일 14시간</p>
        </div>
        <div className="w-12" />
      </div>

      {/* 단계 표시 */}
      <div className="flex gap-1">
        <div className={`flex-1 h-1.5 rounded-full ${step === "rank" || step === "fastest" ? "bg-red-600" : "bg-gray-200"}`} />
        <div className={`flex-1 h-1.5 rounded-full ${step === "fastest" ? "bg-red-600" : "bg-gray-200"}`} />
      </div>

      {/* ─── Step 1: 순위 예측 ─── */}
      {step === "rank" && (
        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">Step 1 / 2 — 순위 예측</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">
              드라이버를 슬롯으로 드래그하거나, 슬롯끼리 드래그해 순서를 바꾸세요.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            {/* 순위 슬롯 */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2">📋 순위 배치</p>
              {slots.map((driver, i) => (
                <RankSlot key={i} position={i} driver={driver} onRemove={handleRemove} />
              ))}
            </div>

            {/* 드라이버 풀 */}
            <div className="lg:sticky lg:top-20">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2">
                드라이버 풀 ({poolDrivers.length}명)
              </p>
              <DroppablePool>
                {poolDrivers.length > 0 ? (
                  <div className="grid grid-cols-4 gap-1.5">
                    {poolDrivers.map((driver) => (
                      <DraggableDriverCard
                        key={driver.id}
                        driver={driver}
                        dragId={`pool:${driver.id}`}
                        size="sm"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-sm text-gray-400 dark:text-gray-500">
                    모든 드라이버가 배치되었습니다 🎉
                  </div>
                )}
              </DroppablePool>
            </div>
          </div>

          {/* 드래그 오버레이 */}
          <DragOverlay dropAnimation={null}>
            {draggingDriver ? <DragGhost driver={draggingDriver} /> : null}
          </DragOverlay>
        </DndContext>
      )}

      {/* ─── Step 2: 패스티스트 랩 ─── */}
      {step === "fastest" && (
        <>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">Step 2 / 2 — 패스티스트 랩</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-0.5">
              가장 빠른 랩을 기록할 드라이버를 선택하세요.{" "}
              <span className="text-green-600 font-medium">+5pts 보너스!</span>
            </p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
            {MOCK_DRIVERS.map((driver) => (
              <button
                key={driver.id}
                onClick={() => setFastestLapDriver(driver)}
                className={`flex flex-col items-center p-2 rounded-xl border-2 transition-all text-xs ${
                  fastestLapDriver?.id === driver.id
                    ? "border-green-500 bg-green-50"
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

          {fastestLapDriver && (
            <div className="flex items-center gap-2 text-sm text-green-700 font-medium bg-green-50 px-4 py-2 rounded-lg border border-green-200">
              ✅ 선택: {fastestLapDriver.code} ({fastestLapDriver.name})
            </div>
          )}
        </>
      )}

      {/* 하단 액션 바 */}
      <div className="sticky bottom-20 md:bottom-4">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 shadow-lg flex items-center justify-between gap-3">
          {step === "rank" ? (
            <>
              <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500">
                배치: <span className="font-bold text-gray-900 dark:text-gray-100">{filledCount}</span> / 20
              </p>
              <Button onClick={() => setStep("fastest")} disabled={filledCount < 20}>
                다음: 패스티스트 랩 →
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setStep("rank")}>
                ← 뒤로
              </Button>
              <Button disabled={!fastestLapDriver} onClick={() => setShowConfirm(true)}>
                🏁 예측 제출하기
              </Button>
            </>
          )}
        </div>
      </div>

      {/* 제출 확인 모달 */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowConfirm(false)} />
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4 text-center">
            <div className="text-3xl mb-2">🏁</div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">예측을 제출하시겠습니까?</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-1">
              제출 후 마감(04.05 14:00)까지 수정 가능합니다.
            </p>
            <div className="flex gap-3 mt-5">
              <Button variant="secondary" fullWidth onClick={() => setShowConfirm(false)}>
                취소
              </Button>
              <Button fullWidth onClick={() => { setShowConfirm(false); setStep("complete"); }}>
                제출하기
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
