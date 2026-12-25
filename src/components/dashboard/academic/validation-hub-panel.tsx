"use client"

import React, { useMemo, useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, QrCode } from "lucide-react"

import { QrCornerFrame } from "./qr-corner-frame"
import { F_LABEL } from "./fonts"
import type { IdentityCardData } from "./card-data"
import type { DayCell } from "@/lib/academic/cycle-engine"

interface ValidationHubPanelProps {
  data: Pick<IdentityCardData, "qrData" | "icode">
  year: number
  month: number
  days: DayCell[]
  onPrevMonth: () => void
  onNextMonth: () => void
}

const WEEKDAYS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"]
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]
const PHASE_STYLE: Record<NonNullable<DayCell["phase"]>, string> = {
  minimal: "border-minimal/40 bg-minimal/15 text-minimal",
  standard: "border-standard/40 bg-standard/15 text-standard",
  maximal: "border-maximal/40 bg-maximal/15 text-maximal",
  over: "border-over/40 bg-over/15 text-over",
}

export function ValidationHubPanel({
  data,
  year,
  month,
  days,
  onPrevMonth,
  onNextMonth,
}: ValidationHubPanelProps) {
  const [hubTab, setHubTab] = useState<"calendar" | "qr">("calendar")
  const calendarSlots = useMemo(() => {
    const leadingBlanks = (new Date(year, month, 1).getDay() + 6) % 7
    const leadingSlots: null[] = Array.from(
      { length: leadingBlanks },
      () => null,
    )
    return [...leadingSlots, ...days] as Array<DayCell | null>
  }, [days, month, year])

  return (
    <div className="flex h-full min-h-125 flex-col rounded-2xl border border-white/5 bg-[#0f0f12] shadow-xl">
      <div className="relative z-20 flex items-center justify-between border-b border-white/5 px-5 py-3.5">
        <h2 className="flex items-center gap-2 text-sm font-medium text-white">
          Validation Hub
        </h2>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setHubTab("calendar")}
            className={`sidebar-shine rounded-lg p-1.5 transition-colors ${hubTab === "calendar" ? "bg-white/10 text-white" : "text-neutral-500 hover:bg-white/5 hover:text-neutral-300"}`}
            title="Calendar View"
          >
            <Calendar size={15} />
          </button>
          <button
            onClick={() => setHubTab("qr")}
            className={`sidebar-shine rounded-lg p-1.5 transition-colors ${hubTab === "qr" ? "bg-white/10 text-white" : "text-neutral-500 hover:bg-white/5 hover:text-neutral-300"}`}
            title="Emergency QR"
          >
            <QrCode size={15} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-5">
        <div className="relative flex flex-1 flex-col overflow-hidden rounded-xl border border-white/5 bg-black/20 shadow-inner">
          <div className="relative grid flex-1 grid-cols-1 grid-rows-1">
            <div
              className={`col-start-1 row-start-1 flex flex-col p-6 font-mono text-xs text-neutral-300 transition-all duration-700 ${hubTab === "calendar" ? "z-10 scale-100 opacity-100" : "pointer-events-none z-0 scale-95 opacity-0"}`}
            >
              <div className="mb-4 flex shrink-0 items-center justify-between border-b border-white/5 pb-4">
                <span className="font-semibold tracking-widest text-neutral-400 uppercase">
                  {MONTHS[month]} {year}
                </span>
                <div className="flex gap-2 text-neutral-500">
                  <button
                    onClick={onPrevMonth}
                    className="rounded p-1 hover:bg-white/5 hover:text-white"
                    aria-label="Bulan sebelumnya"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={onNextMonth}
                    className="rounded p-1 hover:bg-white/5 hover:text-white"
                    aria-label="Bulan berikutnya"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
              <div className="mb-2 flex flex-1 flex-col justify-center">
                <div className="mx-auto grid w-full max-w-65 grid-cols-7 gap-x-2 gap-y-1.5 text-center">
                  {WEEKDAYS.map((day) => (
                    <div
                      key={day}
                      className="pb-2 text-[10px] font-semibold tracking-widest text-neutral-500"
                    >
                      {day}
                    </div>
                  ))}
                  {calendarSlots.map((day, index) => {
                    if (!day)
                      return (
                        <div
                          key={`empty-${index}`}
                          aria-hidden="true"
                          className="h-7"
                        />
                      )
                    const statusStyle = day.phase
                      ? PHASE_STYLE[day.phase]
                      : day.isHoliday
                        ? "border-white/5 bg-white/[0.025] text-neutral-600"
                        : "border-transparent text-neutral-300 hover:border-white/5 hover:bg-white/[0.03]"
                    return (
                      <div
                        key={day.dateISO}
                        title={
                          day.phase
                            ? `Hari ke-${day.cycleDay} — ${day.phase}`
                            : day.isHoliday
                              ? "Libur"
                              : undefined
                        }
                        className={`flex h-7 items-center justify-center rounded-lg border text-[11px] ${statusStyle} ${day.isToday ? "ring-1 ring-orange-400" : ""} ${day.isPending ? "border-dashed opacity-70" : ""}`}
                      >
                        {day.dayNumber}
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="mt-auto flex shrink-0 flex-wrap gap-x-4 gap-y-2 border-t border-white/5 pt-4 text-[10px] text-neutral-500">
                <span className="flex items-center gap-2">
                  <i className="bg-minimal h-2 w-2 rounded-full" />
                  Minimum
                </span>
                <span className="flex items-center gap-2">
                  <i className="bg-standard h-2 w-2 rounded-full" />
                  Standard
                </span>
                <span className="flex items-center gap-2">
                  <i className="bg-maximal h-2 w-2 rounded-full" />
                  Maximum
                </span>
                <span className="flex items-center gap-2">
                  <i className="bg-over h-2 w-2 rounded-full" />
                  Over
                </span>
              </div>
            </div>
            <div
              className={`col-start-1 row-start-1 flex flex-col items-center justify-center p-6 transition-all duration-700 ${hubTab === "qr" ? "z-10 scale-100 opacity-100" : "pointer-events-none z-0 scale-95 opacity-0"}`}
            >
              <QrCornerFrame
                cornerSize="w-2 h-2"
                padding="p-2.5"
                className="mt-4 mb-6"
              >
                {/* QR berasal dari endpoint eksternal yang dinamis; Next Image tidak dapat mengoptimalkannya tanpa konfigurasi remotePatterns. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&margin=0&color=d4d4d8&bgcolor=1c1d22&data=${encodeURIComponent(data.qrData || data.icode)}`}
                  alt="QR verifikasi"
                  className="h-27.5 w-27.5 opacity-90"
                />
              </QrCornerFrame>
              <h3 className="mb-2 font-sans text-xs font-bold tracking-widest text-neutral-300 uppercase">
                Emergency Access
              </h3>
              <p className="mb-6 max-w-55 text-center font-sans text-[10px] leading-relaxed text-neutral-500">
                Tunjukkan kode ini kepada Pelaksana untuk melakukan pemindaian
                secara manual.
              </p>
              <div className="mb-4 flex items-center justify-center gap-2 rounded-full border border-white/10 bg-[#0a0a0c] px-4 py-1.5 shadow-sm">
                <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" />
                <span
                  className="text-[10px] font-medium tracking-[0.25em] text-orange-400"
                  style={F_LABEL}
                >
                  {data.icode}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
