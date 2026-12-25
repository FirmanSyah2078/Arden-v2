"use client"

import React, { use, useMemo } from "react"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { SANDBOX_FONT_STYLES } from "@/components/dashboard/academic/fonts"
import { IdentityCardPanel } from "@/components/dashboard/academic/identity/card-panel"
import { ValidationHubPanel } from "@/components/dashboard/academic/validation-hub-panel"
import { RecentOrdersPanel } from "@/components/dashboard/academic/recent-orders-panel"
import { useAcademicStudent } from "@/hooks/academic/use-academic-student"

export default function StudentDetailPage({
  params,
}: {
  params: Promise<{ slug: string; nanoId: string }>
}) {
  const router = useRouter()
  const { slug, nanoId } = use(params)
  const student = useAcademicStudent(slug, nanoId)
  const cardData = useMemo(
    () =>
      student.currentStudent
        ? {
            name: student.currentStudent.name,
            nis: student.currentStudent.nis,
            kelas: student.classData?.name ?? "-",
            angkatan: student.classData?.academic_year ?? "-",
            waliKelas: student.classData?.wali ?? "-",
            validUntil: student.classData?.academic_year?.split("/")[1] ?? "-",
            photoSrc: "/photo.jpg",
            qrData: student.currentStudent.icode,
            icode: student.currentStudent.icode,
          }
        : null,
    [student.classData, student.currentStudent]
  )
  if (!student.currentStudent || !cardData)
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-foreground text-center text-base font-bold">
          Siswi Tidak Ditemukan
        </p>
        <Button
          variant="outline"
          onClick={() => router.push(`/dashboard/academic/${slug}`)}
          className="rounded-full"
        >
          <ArrowLeft className="mr-2 size-4" />
          Kembali ke Daftar Kelas
        </Button>
      </div>
    )
  return (
    <div className="animate-in fade-in flex w-full flex-1 flex-col font-sans text-neutral-200 antialiased duration-500 print:hidden">
      <style dangerouslySetInnerHTML={{ __html: SANDBOX_FONT_STYLES }} />
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-white/5 pb-6 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-4">
          <button
            onClick={() => router.push(`/dashboard/academic/${slug}`)}
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-transform hover:-translate-x-1 hover:bg-white/10"
            aria-label="Kembali ke kelas"
          >
            <ArrowLeft className="size-4" />
          </button>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
              {student.classData?.name ?? "Academic"}
            </p>
            <h1 className="truncate text-sm font-semibold tracking-wide text-neutral-200">
              {student.currentStudent.name}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.35)]" />
          Academic record
        </div>
      </header>
      <main className="flex w-full flex-1 flex-col">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          <IdentityCardPanel data={cardData} />
          <ValidationHubPanel
            data={cardData}
            year={student.viewYear}
            month={student.viewMonth}
            days={student.calendarDays}
            onPrevMonth={student.goToPrevMonth}
            onNextMonth={student.goToNextMonth}
          />
        </div>
        <RecentOrdersPanel rows={student.historyRows} />
      </main>
    </div>
  )
}
