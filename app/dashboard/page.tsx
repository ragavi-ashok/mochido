"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import AssetVisual from "@/components/AssetVisual"
import CozyRoomScene from "@/components/CozyRoomScene"
import WellnessIslandScene from "@/components/WellnessIslandScene"
import DreamCityScene from "@/components/DreamCityScene"
import StudyDeskScene from "@/components/StudyDeskScene"

type Task = {
  id: number
  title: string
  unlockAsset: string
  completed: boolean
}

type RepeatType = "one-time" | "daily"

type MochiPlan = {
  userId: string
  userName?: string
  planId: string
  goalTitle: string
  goalType: string
  visualWorld: string
  repeatType: RepeatType
  tasks: Task[]
  dailyHistory: Record<string, number[]>
  createdAt: string
  updatedAt?: string
}

function getOrCreateGuestUserId() {
  const existingUserId = localStorage.getItem("mochiUserId")

  if (existingUserId) {
    return existingUserId
  }

  const newUserId = `guest-${Date.now()}`
  localStorage.setItem("mochiUserId", newUserId)

  return newUserId
}

function getSelectedPlanIdFromBrowser() {
  const params = new URLSearchParams(window.location.search)
  return params.get("planId") || localStorage.getItem("mochiSelectedPlanId")
}

function getDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

function dateFromKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number)
  return new Date(year, month - 1, day)
}

function addDays(dateKey: string, days: number) {
  const date = dateFromKey(dateKey)
  date.setDate(date.getDate() + days)
  return getDateKey(date)
}

function formatShortDate(dateKey: string) {
  return dateFromKey(dateKey).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

function formatWeekday(dateKey: string) {
  return dateFromKey(dateKey).toLocaleDateString("en-US", {
    weekday: "short",
  })
}

function getSevenDayKeys(selectedDate: string) {
  return Array.from({ length: 7 }, (_, index) =>
    addDays(selectedDate, index - 6)
  )
}

function getStreakEndingAt(
  dateKey: string,
  dailyHistory: Record<string, number[]>
) {
  let streak = 0
  let cursor = dateKey

  while ((dailyHistory[cursor] || []).length > 0) {
    streak += 1
    cursor = addDays(cursor, -1)
  }

  return streak
}

function migratePlan(rawPlan: any): MochiPlan {
  const userId = rawPlan.userId || getOrCreateGuestUserId()
  const savedUserName = localStorage.getItem("mochiUserName") || "Mochi friend"

  return {
    ...rawPlan,
    userId,
    userName: rawPlan.userName || savedUserName,
    planId: rawPlan.planId || `plan-${Date.now()}`,
    repeatType: rawPlan.repeatType || "one-time",
    dailyHistory: rawPlan.dailyHistory || {},
    tasks: rawPlan.tasks || [],
    createdAt: rawPlan.createdAt || new Date().toISOString(),
    updatedAt: rawPlan.updatedAt || new Date().toISOString(),
  }
}

export default function DashboardPage() {
  const [plan, setPlan] = useState<MochiPlan | null>(null)
  const [selectedDate, setSelectedDate] = useState(getDateKey())
  const [isLoading, setIsLoading] = useState(true)
  const [saveStatus, setSaveStatus] = useState("")
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null)
  const [draftTaskTitle, setDraftTaskTitle] = useState("")

  useEffect(() => {
    async function loadPlan() {
      try {
        const userId = getOrCreateGuestUserId()
        const selectedPlanId = getSelectedPlanIdFromBrowser()

        const response = selectedPlanId
          ? await fetch(`/api/plans?userId=${userId}&planId=${selectedPlanId}`)
          : await fetch(`/api/plans?userId=${userId}`)

        if (!response.ok) {
          throw new Error("Failed to load plan from DynamoDB")
        }

        const data = await response.json()

        if (data.plan) {
          const migratedPlan = migratePlan(data.plan)

          localStorage.setItem("mochiUserId", migratedPlan.userId)
          localStorage.setItem("mochiSelectedPlanId", migratedPlan.planId)

          if (migratedPlan.userName) {
            localStorage.setItem("mochiUserName", migratedPlan.userName)
          }

          localStorage.setItem("mochiPlan", JSON.stringify(migratedPlan))
          setPlan(migratedPlan)
          setIsLoading(false)
          return
        }

        const savedPlan = localStorage.getItem("mochiPlan")

        if (savedPlan) {
          const migratedPlan = migratePlan(JSON.parse(savedPlan))
          setPlan(migratedPlan)
        }
      } catch (error) {
        console.error("Failed to load plan from DynamoDB", error)

        const savedPlan = localStorage.getItem("mochiPlan")

        if (savedPlan) {
          const migratedPlan = migratePlan(JSON.parse(savedPlan))
          setPlan(migratedPlan)
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadPlan()
  }, [])

  async function savePlan(updatedPlan: MochiPlan) {
    const planToSave = {
      ...updatedPlan,
      userId: updatedPlan.userId || getOrCreateGuestUserId(),
      userName:
        updatedPlan.userName ||
        localStorage.getItem("mochiUserName") ||
        "Mochi friend",
      updatedAt: new Date().toISOString(),
    }

    setPlan(planToSave)
    localStorage.setItem("mochiUserId", planToSave.userId)
    localStorage.setItem("mochiSelectedPlanId", planToSave.planId)
    localStorage.setItem("mochiPlan", JSON.stringify(planToSave))
    setSaveStatus("Saving...")

    try {
      const response = await fetch("/api/plans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(planToSave),
      })

      if (!response.ok) {
        throw new Error("Failed to save plan to DynamoDB")
      }

      setSaveStatus("Saved to DynamoDB")
    } catch (error) {
      console.error("Failed to save plan to DynamoDB", error)
      setSaveStatus("Saved locally, DynamoDB update failed")
    }
  }

  function isTaskCompletedForSelectedDate(taskId: number) {
    if (!plan) return false

    if (plan.repeatType === "daily") {
      return (plan.dailyHistory[selectedDate] || []).includes(taskId)
    }

    return plan.tasks.some((task) => task.id === taskId && task.completed)
  }

  function getTaskCompletionCount(taskId: number) {
    if (!plan) return 0

    if (plan.repeatType === "daily") {
      return Object.values(plan.dailyHistory).filter((completedIds) =>
        completedIds.includes(taskId)
      ).length
    }

    return plan.tasks.some((task) => task.id === taskId && task.completed)
      ? 1
      : 0
  }

  function toggleTask(taskId: number) {
    if (!plan) return

    if (plan.repeatType === "daily") {
      const completedForDate = plan.dailyHistory[selectedDate] || []
      const alreadyCompleted = completedForDate.includes(taskId)

      const updatedCompletedForDate = alreadyCompleted
        ? completedForDate.filter((id) => id !== taskId)
        : [...completedForDate, taskId]

      const updatedPlan = {
        ...plan,
        dailyHistory: {
          ...plan.dailyHistory,
          [selectedDate]: updatedCompletedForDate,
        },
      }

      void savePlan(updatedPlan)
      return
    }

    const updatedTasks = plan.tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    )

    void savePlan({
      ...plan,
      tasks: updatedTasks,
    })
  }

  function startEditingTask(task: Task) {
    setEditingTaskId(task.id)
    setDraftTaskTitle(task.title)
  }

  function cancelEditingTask() {
    setEditingTaskId(null)
    setDraftTaskTitle("")
  }

  function saveEditedTask(taskId: number) {
    if (!plan) return

    const cleanedTitle = draftTaskTitle.trim()

    if (!cleanedTitle) return

    const updatedTasks = plan.tasks.map((task) =>
      task.id === taskId ? { ...task, title: cleanedTitle } : task
    )

    void savePlan({
      ...plan,
      tasks: updatedTasks,
    })

    setEditingTaskId(null)
    setDraftTaskTitle("")
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#fffaf5] px-6 py-10 text-[#223127]">
        <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-8 text-center shadow">
          <h1 className="text-3xl font-bold text-[#3f7d58]">
            Loading your Mochi plan...
          </h1>
        </div>
      </main>
    )
  }

  if (!plan) {
    return (
      <main className="min-h-screen bg-[#fffaf5] px-6 py-10 text-[#223127]">
        <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-8 text-center shadow">
          <h1 className="text-3xl font-bold text-[#3f7d58]">
            No Mochi plan yet
          </h1>

          <p className="mt-3 text-[#6b7a70]">
            Create a goal first to see your progress world.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-3xl bg-[#e85d75] px-6 py-3 font-bold text-white"
          >
            Create a Plan
          </Link>
        </div>
      </main>
    )
  }

  const isDaily = plan.repeatType === "daily"

  const completedTodayCount = plan.tasks.filter((task) =>
    isTaskCompletedForSelectedDate(task.id)
  ).length

  const progress =
    plan.tasks.length === 0
      ? 0
      : Math.round((completedTodayCount / plan.tasks.length) * 100)

  const assetStages = Object.fromEntries(
    plan.tasks.map((task) => [task.unlockAsset, getTaskCompletionCount(task.id)])
  )

  const completedTasksForWorld = plan.tasks.filter(
    (task) => getTaskCompletionCount(task.id) > 0
  )

  const sevenDayKeys = getSevenDayKeys(selectedDate)
  const streak = getStreakEndingAt(selectedDate, plan.dailyHistory)

  const totalCompletions = isDaily
    ? Object.values(plan.dailyHistory).reduce(
        (total, completedIds) => total + completedIds.length,
        0
      )
    : plan.tasks.filter((task) => task.completed).length

  const roomLevel =
    totalCompletions >= 24
      ? 5
      : totalCompletions >= 18
        ? 4
        : totalCompletions >= 12
          ? 3
          : totalCompletions >= 6
            ? 2
            : 1

  const worldTitle =
    plan.visualWorld === "Cozy House"
      ? "My Cozy Living Room"
      : plan.visualWorld === "Wellness Island"
        ? "My Wellness Island"
        : plan.visualWorld === "Dream City"
          ? "My Dream City"
          : plan.visualWorld === "Study Desk"
            ? "My Study Desk"
            : "My Mochi World"

  const worldSubtitle =
    plan.visualWorld === "Cozy House"
      ? "Your expanding room"
      : plan.visualWorld === "Wellness Island"
        ? "Your growing island"
        : plan.visualWorld === "Dream City"
          ? "Your future city"
          : plan.visualWorld === "Study Desk"
            ? "Your focus desk"
            : "Your progress world"

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fffaf5] px-6 py-10 text-[#223127]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-60px] h-96 w-96 rounded-full bg-[#dbeac7]/70 blur-3xl" />
        <div className="absolute right-[-120px] top-32 h-96 w-96 rounded-full bg-[#f8c8d0]/60 blur-3xl" />
        <div className="absolute bottom-[-120px] left-1/3 h-96 w-96 rounded-full bg-[#e9f3dc]/80 blur-3xl" />
      </div>

      <section className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Link href="/" className="text-sm font-bold text-[#3f7d58]">
              ← Back to my plans
            </Link>

            <p className="mt-5 text-sm font-bold uppercase tracking-wide text-[#3f7d58]">
              {plan.visualWorld} / {isDaily ? "Daily Ritual" : "One-time Goal"}
            </p>

            <h1 className="mt-2 text-4xl font-extrabold text-[#223127]">
              {worldTitle}
            </h1>

            <p className="mt-2 text-xl font-bold text-[#3f7d58]">
              {plan.goalTitle}
            </p>

            <p className="mt-2 text-[#6b7a70]">
              {isDaily
                ? "Repeat tiny steps. Your world upgrades and expands little by little."
                : "Complete tiny steps and watch your world come alive."}
            </p>

            <div className="mt-3 rounded-2xl border border-[#dbeac7] bg-white/80 px-4 py-3 text-sm text-[#6b7a70]">
              <span className="font-bold text-[#223127]">
                {plan.userName || "Mochi friend"}
              </span>{" "}
              · Plan ID:{" "}
              <span className="font-mono text-xs text-[#3f7d58]">
                {plan.planId}
              </span>
            </div>

            {saveStatus && (
              <p className="mt-2 text-sm font-semibold text-[#6b7a70]">
                {saveStatus}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-3xl border border-[#dbeac7] bg-white/90 px-5 py-4 shadow-sm">
              <div className="text-sm font-bold text-[#6b7a70]">
                {isDaily ? "Selected day" : "Progress"}
              </div>

              <div className="text-3xl font-extrabold text-[#3f7d58]">
                {progress}%
              </div>
            </div>

            {isDaily && (
              <div className="rounded-3xl border border-[#f8c8d0] bg-white/90 px-5 py-4 shadow-sm">
                <div className="text-sm font-bold text-[#6b7a70]">Streak</div>

                <div className="text-3xl font-extrabold text-[#e85d75]">
                  {streak}
                </div>
              </div>
            )}

            <div className="rounded-3xl border border-[#dbeac7] bg-white/90 px-5 py-4 shadow-sm">
              <div className="text-sm font-bold text-[#6b7a70]">
                World level
              </div>

              <div className="text-3xl font-extrabold text-[#3f7d58]">
                {roomLevel}
              </div>
            </div>
          </div>
        </div>

        {isDaily && (
          <div className="mb-6 rounded-[2rem] border border-[#f3d6dc] bg-white/90 p-5 shadow-xl shadow-[#f8c8d0]/20">
            <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <h2 className="text-xl font-bold text-[#223127]">
                  Daily Mochi Calendar
                </h2>

                <p className="text-sm text-[#6b7a70]">
                  Complete the same steps on new days to upgrade objects. After
                  enough completions, your world expands.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedDate(addDays(selectedDate, -1))}
                  className="rounded-2xl border border-[#dbeac7] bg-white px-4 py-2 text-sm font-bold text-[#3f7d58]"
                >
                  Previous day
                </button>

                <button
                  onClick={() => setSelectedDate(getDateKey())}
                  className="rounded-2xl border border-[#dbeac7] bg-white px-4 py-2 text-sm font-bold text-[#3f7d58]"
                >
                  Today
                </button>

                <button
                  onClick={() => setSelectedDate(addDays(selectedDate, 1))}
                  className="rounded-2xl bg-[#3f7d58] px-4 py-2 text-sm font-bold text-white"
                >
                  Next day
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {sevenDayKeys.map((dateKey) => {
                const completedCount = (plan.dailyHistory[dateKey] || []).length
                const isSelected = dateKey === selectedDate

                return (
                  <button
                    key={dateKey}
                    onClick={() => setSelectedDate(dateKey)}
                    className={`rounded-2xl border p-3 text-center transition ${
                      isSelected
                        ? "border-[#e85d75] bg-[#fff1f4]"
                        : "border-[#e6ded7] bg-white hover:bg-[#f6faef]"
                    }`}
                  >
                    <div className="text-xs font-bold text-[#6b7a70]">
                      {formatWeekday(dateKey)}
                    </div>

                    <div className="mt-1 text-sm font-bold text-[#223127]">
                      {formatShortDate(dateKey)}
                    </div>

                    <div
                      className={`mx-auto mt-2 h-3 w-3 rounded-full ${
                        completedCount > 0 ? "bg-[#3f7d58]" : "bg-[#e6ded7]"
                      }`}
                    />

                    <div className="mt-1 text-xs text-[#6b7a70]">
                      {completedCount}/{plan.tasks.length}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="rounded-[2rem] border border-[#f3d6dc] bg-white/90 p-7 shadow-xl shadow-[#f8c8d0]/30 backdrop-blur">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#223127]">
                  {isDaily
                    ? `Tiny steps for ${formatShortDate(selectedDate)}`
                    : "My tiny steps"}
                </h2>

                <p className="mt-2 text-sm text-[#6b7a70]">
                  Edit any task to personalize your plan.
                </p>
              </div>
            </div>

            <div className="mt-5 h-4 overflow-hidden rounded-full bg-[#dbeac7]">
              <div
                className="h-full rounded-full bg-[#3f7d58] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-7 space-y-3">
              {plan.tasks.map((task) => {
                const completionCount = getTaskCompletionCount(task.id)
                const isCompleted = isTaskCompletedForSelectedDate(task.id)

                return (
                  <div
                    key={task.id}
                    className="rounded-3xl border border-[#efe6df] bg-white p-4 transition hover:border-[#9caf88] hover:bg-[#f6faef]"
                  >
                    <div className="flex items-start gap-4">
                      <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => toggleTask(task.id)}
                        className="mt-1 h-5 w-5 accent-[#3f7d58]"
                      />

                      <div className="flex-1">
                        {editingTaskId === task.id ? (
                          <div>
                            <input
                              value={draftTaskTitle}
                              onChange={(event) =>
                                setDraftTaskTitle(event.target.value)
                              }
                              className="w-full rounded-2xl border border-[#dbeac7] bg-white px-4 py-3 font-semibold text-[#223127] outline-none focus:border-[#9caf88] focus:ring-4 focus:ring-[#dbeac7]"
                              placeholder="Write your tiny task"
                            />

                            <div className="mt-3 flex flex-wrap gap-2">
                              <button
                                onClick={() => saveEditedTask(task.id)}
                                className="rounded-2xl bg-[#3f7d58] px-4 py-2 text-sm font-bold text-white"
                              >
                                Save task
                              </button>

                              <button
                                onClick={cancelEditingTask}
                                className="rounded-2xl border border-[#dbeac7] bg-white px-4 py-2 text-sm font-bold text-[#3f7d58]"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div
                              className={
                                isCompleted
                                  ? "font-semibold text-[#9aa59d] line-through"
                                  : "font-semibold text-[#223127]"
                              }
                            >
                              {task.title}
                            </div>

                            <div className="mt-1 text-sm text-[#6b7a70]">
                              Unlocks:{" "}
                              <span className="font-medium text-[#3f7d58]">
                                {task.unlockAsset}
                              </span>
                            </div>

                            {isDaily && completionCount > 0 && (
                              <div className="mt-2 inline-block rounded-full bg-[#f6faef] px-3 py-1 text-xs font-bold text-[#3f7d58]">
                                Upgrade stage {Math.min(completionCount, 5)}
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      {editingTaskId !== task.id && (
                        <button
                          onClick={() => startEditingTask(task)}
                          className="rounded-2xl border border-[#f8c8d0] bg-[#fff1f4] px-4 py-2 text-sm font-bold text-[#e85d75]"
                        >
                          Edit
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#f3d6dc] bg-white/90 p-7 shadow-xl shadow-[#f8c8d0]/30 backdrop-blur">
            <h2 className="text-2xl font-bold text-[#223127]">
              {worldSubtitle}
            </h2>

            <p className="mt-2 text-[#6b7a70]">
              {isDaily
                ? "Objects upgrade first. Then your world expands as your daily effort grows."
                : "Every completed task adds something to your world."}
            </p>

            <div className="mt-7">
              {plan.visualWorld === "Cozy House" ? (
                <CozyRoomScene
                  assetStages={assetStages}
                  roomLevel={roomLevel}
                />
              ) : plan.visualWorld === "Wellness Island" ? (
                <WellnessIslandScene
                  assetStages={assetStages}
                  roomLevel={roomLevel}
                />
              ) : plan.visualWorld === "Dream City" ? (
                <DreamCityScene
                  assetStages={assetStages}
                  roomLevel={roomLevel}
                />
              ) : plan.visualWorld === "Study Desk" ? (
                <StudyDeskScene
                  assetStages={assetStages}
                  roomLevel={roomLevel}
                />
              ) : (
                <div className="rounded-[2rem] border border-[#dbeac7] bg-gradient-to-br from-[#f6faef] via-[#fff7f9] to-[#f8c8d0]/30 p-6">
                  {completedTasksForWorld.length === 0 ? (
                    <div className="rounded-3xl bg-white/75 p-12 text-center text-[#6b7a70] shadow-sm">
                      <div className="mx-auto mb-4 h-16 w-16 rounded-full border border-[#dbeac7] bg-[#f6faef]" />
                      <p className="font-medium">
                        Your world is waiting for its first tiny win.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                      {completedTasksForWorld.map((task) => (
                        <div
                          key={task.id}
                          className="rounded-3xl border border-[#dbeac7] bg-white/85 p-5 text-center shadow-sm transition hover:scale-[1.02]"
                        >
                          <AssetVisual asset={task.unlockAsset} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-7 rounded-3xl border border-[#efe6df] bg-[#fffaf5] p-5">
              <h3 className="font-bold text-[#223127]">Progress summary</h3>

              <p className="mt-2 text-sm leading-relaxed text-[#6b7a70]">
                You have{" "}
                <span className="font-bold text-[#3f7d58]">
                  {totalCompletions}
                </span>{" "}
                total tiny wins. Your world is currently level{" "}
                <span className="font-bold text-[#3f7d58]">{roomLevel}</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}