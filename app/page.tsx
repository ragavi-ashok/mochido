"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

type GoalType = "health" | "career" | "home" | "learning"
type RepeatType = "one-time" | "daily"

type Task = {
  id: number
  title: string
  unlockAsset: string
  completed: boolean
}

type PreviousPlan = {
  userId: string
  userName?: string
  planId: string
  goalTitle: string
  goalType: GoalType
  visualWorld: string
  repeatType: RepeatType
  tasks: Task[]
  dailyHistory: Record<string, number[]>
  createdAt: string
  updatedAt?: string
}

const goalThemes: Record<GoalType, string> = {
  health: "Wellness Island",
  career: "Dream City",
  home: "Cozy House",
  learning: "Study Desk",
}

const goalDescriptions: Record<GoalType, string> = {
  health: "Build calm routines and tiny wellness wins.",
  career: "Grow your future one small step at a time.",
  home: "Create a cozy space through tiny resets.",
  learning: "Turn studying into small focused progress.",
}

const taskTemplates: Record<GoalType, Task[]> = {
  health: [
    { id: 1, title: "Drink water after waking up", unlockAsset: "Water Spring", completed: false },
    { id: 2, title: "Stretch for 5 minutes", unlockAsset: "Yoga Mat", completed: false },
    { id: 3, title: "Walk for 15 minutes", unlockAsset: "Walking Path", completed: false },
    { id: 4, title: "Eat one simple breakfast", unlockAsset: "Fruit Tree", completed: false },
    { id: 5, title: "Avoid phone for first 15 minutes", unlockAsset: "Hammock", completed: false },
    { id: 6, title: "Write one mood note", unlockAsset: "Sunrise Glow", completed: false },
  ],
  career: [
    { id: 1, title: "Update one resume section", unlockAsset: "Resume Building", completed: false },
    { id: 2, title: "Add one project to portfolio", unlockAsset: "Portfolio Tower", completed: false },
    { id: 3, title: "Practice one interview question", unlockAsset: "Interview Spotlight", completed: false },
    { id: 4, title: "Apply to one role", unlockAsset: "Career Road", completed: false },
    { id: 5, title: "Write one work impact note", unlockAsset: "Office Light", completed: false },
    { id: 6, title: "Connect with one person on LinkedIn", unlockAsset: "Networking Bridge", completed: false },
  ],
  home: [
    { id: 1, title: "Clear one surface", unlockAsset: "Lamp", completed: false },
    { id: 2, title: "Put away 5 items", unlockAsset: "Sofa", completed: false },
    { id: 3, title: "Start one laundry load", unlockAsset: "Rug", completed: false },
    { id: 4, title: "Take out trash", unlockAsset: "Plant", completed: false },
    { id: 5, title: "Wipe one area", unlockAsset: "Window", completed: false },
    { id: 6, title: "Set a 10-minute reset timer", unlockAsset: "Bookshelf", completed: false },
  ],
  learning: [
    { id: 1, title: "Complete one beginner lesson", unlockAsset: "Notebook", completed: false },
    { id: 2, title: "Take 5 notes", unlockAsset: "Pen Cup", completed: false },
    { id: 3, title: "Practice one small example", unlockAsset: "Laptop", completed: false },
    { id: 4, title: "Solve one exercise", unlockAsset: "Books", completed: false },
    { id: 5, title: "Review one mistake", unlockAsset: "Coffee Cup", completed: false },
    { id: 6, title: "Write what you learned today", unlockAsset: "Desk Lamp", completed: false },
  ],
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

function getCompletedCount(plan: PreviousPlan) {
  if (plan.repeatType === "daily") {
    return Object.values(plan.dailyHistory || {}).reduce(
      (total, taskIds) => total + taskIds.length,
      0
    )
  }

  return (plan.tasks || []).filter((task) => task.completed).length
}

function formatDate(value?: string) {
  if (!value) return "Recently"

  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

export default function Home() {
  const router = useRouter()

  const [goalType, setGoalType] = useState<GoalType>("home")
  const [goalText, setGoalText] = useState("")
  const [repeatType, setRepeatType] = useState<RepeatType>("daily")
  const [userName, setUserName] = useState("")
  const [previousPlans, setPreviousPlans] = useState<PreviousPlan[]>([])
  const [isLoadingPlans, setIsLoadingPlans] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    async function loadPreviousPlans() {
      try {
        const userId = getOrCreateGuestUserId()
        const savedName = localStorage.getItem("mochiUserName") || ""

        setUserName(savedName)

        const response = await fetch(`/api/plans?userId=${userId}`)
        const data = await response.json()

        setPreviousPlans(data.plans || [])
      } catch (error) {
        console.error("Could not load previous plans", error)
      } finally {
        setIsLoadingPlans(false)
      }
    }

    loadPreviousPlans()
  }, [])

  function openPreviousPlan(plan: PreviousPlan) {
    localStorage.setItem("mochiUserId", plan.userId)

    if (plan.userName) {
      localStorage.setItem("mochiUserName", plan.userName)
    }

    localStorage.setItem("mochiSelectedPlanId", plan.planId)
    localStorage.setItem("mochiPlan", JSON.stringify(plan))

    router.push(`/dashboard?planId=${plan.planId}`)
  }

  async function createPlan() {
    setIsSaving(true)
    setErrorMessage("")

    const now = new Date().toISOString()
    const planId = `plan-${Date.now()}`
    const userId = getOrCreateGuestUserId()
    const cleanedUserName = userName.trim() || "Mochi friend"

    localStorage.setItem("mochiUserName", cleanedUserName)

    const tasks = taskTemplates[goalType].map((task) => ({
      ...task,
      completed: false,
    }))

    const plan = {
      userId,
      userName: cleanedUserName,
      planId,
      goalTitle: goalText || "My Mochi Goal",
      goalType,
      visualWorld: goalThemes[goalType],
      repeatType,
      tasks,
      dailyHistory: {},
      createdAt: now,
      updatedAt: now,
    }

    try {
      const response = await fetch("/api/plans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(plan),
      })

      if (!response.ok) {
        throw new Error("Failed to save plan")
      }

      const data = await response.json()

      localStorage.setItem("mochiSelectedPlanId", data.plan.planId)
      localStorage.setItem("mochiPlan", JSON.stringify(data.plan))

      router.push(`/dashboard?planId=${data.plan.planId}`)
    } catch (error) {
      console.error(error)

      setErrorMessage(
        "I could not save this plan to DynamoDB yet. Please check the terminal error."
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fffaf5] px-6 py-10 text-[#223127]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-60px] h-96 w-96 rounded-full bg-[#dbeac7]/70 blur-3xl" />
        <div className="absolute right-[-120px] top-32 h-96 w-96 rounded-full bg-[#f8c8d0]/60 blur-3xl" />
        <div className="absolute bottom-[-120px] left-1/3 h-96 w-96 rounded-full bg-[#e9f3dc]/80 blur-3xl" />
      </div>

      <section className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 h-2 w-24 rounded-full bg-gradient-to-r from-[#9caf88] via-[#f8c8d0] to-[#e85d75]" />

          <h1 className="text-6xl font-extrabold tracking-tight text-[#3f7d58]">
            MochiDo
          </h1>

          <p className="mt-3 text-2xl font-medium text-[#33443a]">
            Tiny tasks. Sweet progress.
          </p>

          <p className="mt-4 text-lg text-[#5f6f64]">
            Turn daily effort into a world that grows with you.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-[#f3d6dc] bg-white/90 p-7 shadow-xl shadow-[#f8c8d0]/30 backdrop-blur">
            <p className="text-sm font-bold uppercase tracking-wide text-[#3f7d58]">
              Guest profile
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#223127]">
              {userName.trim()
                ? `Welcome back, ${userName}`
                : "Welcome to MochiDo"}
            </h2>

            <p className="mt-2 text-[#6b7a70]">
              Add your name so MochiDo can show your previous plans on this browser.
            </p>

            <input
              value={userName}
              onChange={(event) => setUserName(event.target.value)}
              placeholder="Your name, like Ragavi"
              className="mt-5 w-full rounded-3xl border border-[#e6ded7] bg-white px-5 py-4 text-lg outline-none transition placeholder:text-[#9aa59d] focus:border-[#9caf88] focus:ring-4 focus:ring-[#dbeac7]"
            />

            <div className="mt-7">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#223127]">
                  Previous plans
                </h3>

                <span className="rounded-full bg-[#f6faef] px-3 py-1 text-xs font-bold text-[#3f7d58]">
                  Saved plans
                </span>
              </div>

              {isLoadingPlans ? (
                <p className="mt-4 text-sm text-[#6b7a70]">
                  Loading your previous plans...
                </p>
              ) : previousPlans.length === 0 ? (
                <div className="mt-4 rounded-3xl border border-dashed border-[#dbeac7] bg-[#f6faef]/70 p-6 text-center">
                  <p className="font-semibold text-[#3f7d58]">
                    No previous plans yet.
                  </p>

                  <p className="mt-1 text-sm text-[#6b7a70]">
                    Create your first Mochi plan and it will appear here next time.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {previousPlans.map((plan) => (
                    <button
                      key={plan.planId}
                      onClick={() => openPreviousPlan(plan)}
                      className="w-full rounded-3xl border border-[#efe6df] bg-white p-4 text-left transition hover:border-[#9caf88] hover:bg-[#f6faef]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-bold text-[#223127]">
                            {plan.goalTitle}
                          </div>

                          <div className="mt-1 text-sm text-[#3f7d58]">
                            {plan.visualWorld} · {plan.repeatType}
                          </div>

                          <div className="mt-1 text-xs text-[#6b7a70]">
                            Updated {formatDate(plan.updatedAt || plan.createdAt)}
                          </div>
                        </div>

                        <div className="rounded-2xl bg-[#fff1f4] px-3 py-2 text-sm font-bold text-[#e85d75]">
                          {getCompletedCount(plan)} wins
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#f3d6dc] bg-white/90 p-8 shadow-xl shadow-[#f8c8d0]/30 backdrop-blur">
            <h2 className="mb-2 text-3xl font-bold text-[#223127]">
              Create a new Mochi plan
            </h2>

            <p className="mb-7 text-[#6b7a70]">
              Choose a goal type, pick a rhythm, and MochiDo will turn it into tiny steps.
            </p>

            <label className="mb-3 block font-semibold text-[#223127]">
              Choose a goal type
            </label>

            <div className="mb-7 grid grid-cols-2 gap-4">
              {(["health", "career", "home", "learning"] as GoalType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setGoalType(type)}
                  className={`rounded-3xl border p-5 text-left capitalize transition ${
                    goalType === type
                      ? "border-[#e85d75] bg-[#fff1f4] shadow-md shadow-[#f8c8d0]/50"
                      : "border-[#e6ded7] bg-white hover:border-[#9caf88] hover:bg-[#f6faef]"
                  }`}
                >
                  <div className="text-lg font-bold text-[#223127]">
                    {type}
                  </div>

                  <div className="mt-1 text-sm font-medium text-[#3f7d58]">
                    {goalThemes[type]}
                  </div>

                  <div className="mt-2 text-xs leading-relaxed text-[#6b7a70]">
                    {goalDescriptions[type]}
                  </div>
                </button>
              ))}
            </div>

            <label className="mb-3 block font-semibold text-[#223127]">
              How often do you want to work on this?
            </label>

            <div className="mb-7 grid grid-cols-2 gap-4">
              <button
                onClick={() => setRepeatType("one-time")}
                className={`rounded-3xl border p-5 text-left transition ${
                  repeatType === "one-time"
                    ? "border-[#e85d75] bg-[#fff1f4] shadow-md shadow-[#f8c8d0]/50"
                    : "border-[#e6ded7] bg-white hover:border-[#9caf88] hover:bg-[#f6faef]"
                }`}
              >
                <div className="font-bold text-[#223127]">One-time goal</div>

                <div className="mt-1 text-sm text-[#6b7a70]">
                  Complete the plan once.
                </div>
              </button>

              <button
                onClick={() => setRepeatType("daily")}
                className={`rounded-3xl border p-5 text-left transition ${
                  repeatType === "daily"
                    ? "border-[#e85d75] bg-[#fff1f4] shadow-md shadow-[#f8c8d0]/50"
                    : "border-[#e6ded7] bg-white hover:border-[#9caf88] hover:bg-[#f6faef]"
                }`}
              >
                <div className="font-bold text-[#223127]">Daily ritual</div>

                <div className="mt-1 text-sm text-[#6b7a70]">
                  Repeat tiny steps every day.
                </div>
              </button>
            </div>

            <label className="mb-3 block font-semibold text-[#223127]">
              What goal do you want to work on?
            </label>

            <input
              value={goalText}
              onChange={(event) => setGoalText(event.target.value)}
              placeholder="Make my home feel calm"
              className="mb-7 w-full rounded-3xl border border-[#e6ded7] bg-white px-5 py-4 text-lg outline-none transition placeholder:text-[#9aa59d] focus:border-[#9caf88] focus:ring-4 focus:ring-[#dbeac7]"
            />

            {errorMessage && (
              <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {errorMessage}
              </div>
            )}

            <button
              onClick={createPlan}
              disabled={isSaving}
              className="w-full rounded-3xl bg-[#e85d75] px-6 py-4 text-lg font-bold text-white shadow-lg shadow-[#f8c8d0] transition hover:bg-[#d94c66] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving to DynamoDB..." : "Create My Mochi Plan"}
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}