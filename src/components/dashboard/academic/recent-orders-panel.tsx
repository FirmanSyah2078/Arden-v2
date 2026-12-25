"use client"

import React, { useMemo, useState } from "react"
import { Search } from "lucide-react"

type CycleHistoryRow = {
  id: number
  startDate: string
  endDate: string | null
  durationDays: number
  phase: "minimal" | "standard" | "maximal" | "over"
  isAnomalyInterval: boolean
  source: "pelaksana" | "mandiri_libur"
}
interface RecentOrdersPanelProps {
  rows: CycleHistoryRow[]
}
const PHASE_STYLES: Record<
  CycleHistoryRow["phase"],
  { dot: string; text: string; bg: string; label: string }
> = {
  minimal: {
    dot: "bg-minimal",
    text: "text-minimal",
    bg: "bg-minimal/10",
    label: "Minimum",
  },
  standard: {
    dot: "bg-standard",
    text: "text-standard",
    bg: "bg-standard/10",
    label: "Standard",
  },
  maximal: {
    dot: "bg-maximal",
    text: "text-maximal",
    bg: "bg-maximal/10",
    label: "Maximum",
  },
  over: { dot: "bg-over", text: "text-over", bg: "bg-over/10", label: "Over" },
}
function formatDate(date: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`))
}

export function RecentOrdersPanel({ rows }: RecentOrdersPanelProps) {
  const [search, setSearch] = useState("")
  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return query
      ? rows.filter((row) =>
          `${row.startDate} ${row.endDate ?? "berjalan"} ${row.phase} ${row.source}`
            .toLowerCase()
            .includes(query)
        )
      : rows
  }, [rows, search])
  return (
    <div className="mt-6 rounded-2xl border border-white/5 bg-[#0f0f12] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-5 py-3.5">
        <h2 className="flex items-center gap-2 text-sm font-medium text-white">
          Riwayat Siklus{" "}
          <span className="text-sm font-normal text-neutral-500">
            {rows.length} Catatan
          </span>
        </h2>
        <div className="flex w-64 items-center gap-2 rounded-lg border border-white/10 bg-white/3 px-3 py-2">
          <Search size={15} className="text-neutral-500" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari riwayat..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-neutral-500"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-190 border-collapse text-sm">
          <thead>
            <tr className="bg-white/2 text-left text-xs tracking-wider text-neutral-500 uppercase">
              <th className="px-6 py-4 font-medium">Mulai</th>
              <th className="px-6 py-4 font-medium">Selesai</th>
              <th className="px-6 py-4 font-medium">Durasi</th>
              <th className="px-6 py-4 font-medium">Sumber</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row) => {
              const phase = PHASE_STYLES[row.phase]
              return (
                <tr
                  key={row.id}
                  className="border-b border-white/5 text-neutral-300 transition-colors last:border-0 hover:bg-white/2"
                >
                  <td className="px-6 py-4">{formatDate(row.startDate)}</td>
                  <td className="px-6 py-4 text-neutral-400">
                    {row.endDate ? formatDate(row.endDate) : "Masih berjalan"}
                  </td>
                  <td className="px-6 py-4 text-neutral-400">
                    {row.durationDays} hari
                  </td>
                  <td className="px-6 py-4 text-neutral-400">
                    {row.source === "mandiri_libur"
                      ? "Lapor mandiri (libur)"
                      : "Pelaksana"}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border border-white/5 px-3 py-1.5 text-[11px] font-medium ${phase.bg} ${phase.text}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${phase.dot}`}
                      />
                      {phase.label}
                      {row.isAnomalyInterval ? " · Anomali interval" : ""}
                    </span>
                  </td>
                </tr>
              )
            })}
            {filteredRows.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-8 text-center text-neutral-600"
                >
                  Belum ada riwayat yang sesuai.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
