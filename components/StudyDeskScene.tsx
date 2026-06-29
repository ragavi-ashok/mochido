type StudyDeskSceneProps = {
  assetStages: Record<string, number>
  roomLevel: number
}

export default function StudyDeskScene({
  assetStages,
  roomLevel,
}: StudyDeskSceneProps) {
  const stageFor = (assetName: string) => {
    const match = Object.entries(assetStages).find(([asset]) =>
      asset.toLowerCase().includes(assetName.toLowerCase())
    )

    return match ? Math.min(match[1], 5) : 0
  }

  const notebookStage = stageFor("Notebook")
  const penStage = stageFor("Pen Cup")
  const laptopStage = stageFor("Laptop")
  const booksStage = stageFor("Books")
  const coffeeStage = stageFor("Coffee Cup")
  const lampStage = stageFor("Desk Lamp")

  const isEmpty =
    notebookStage === 0 &&
    penStage === 0 &&
    laptopStage === 0 &&
    booksStage === 0 &&
    coffeeStage === 0 &&
    lampStage === 0

  return (
    <div className="relative mx-auto h-[620px] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#dbeac7] bg-[#fffaf5] shadow-inner">
      <div className="absolute inset-x-0 top-0 h-[65%] bg-gradient-to-b from-[#fff4f6] to-[#fffaf5]" />
      <div className="absolute bottom-0 left-0 right-0 h-[38%] bg-[#d6b994]" />

      {roomLevel >= 2 && (
        <div className="absolute left-20 top-24 h-20 w-52 rounded-2xl bg-[#dbeac7] shadow">
          <div className="mx-5 mt-5 h-4 rounded bg-[#9caf88]" />
          <div className="mx-5 mt-3 h-4 rounded bg-[#f8c8d0]" />
        </div>
      )}

      {roomLevel >= 3 && (
        <div className="absolute right-24 top-20 h-28 w-28 rounded-full bg-[#ffd36e]/60 blur-2xl" />
      )}

      <div className="absolute bottom-28 left-1/2 h-24 w-[680px] -translate-x-1/2 rounded-[2rem] bg-[#9caf88] shadow-2xl" />
      <div className="absolute bottom-8 left-[20%] h-32 w-8 rounded bg-[#6b4f3a]" />
      <div className="absolute bottom-8 right-[20%] h-32 w-8 rounded bg-[#6b4f3a]" />

      {laptopStage >= 1 && (
        <div className="absolute bottom-44 left-1/2 h-40 w-64 -translate-x-1/2">
          <div className="h-32 w-64 rounded-2xl bg-[#3f7d58] p-4 shadow-xl">
            <div className="h-full rounded-xl bg-[#eaf7ff]" />
          </div>
          <div className="mx-auto h-5 w-80 rounded-b-2xl bg-[#6f8f5f]" />
          {laptopStage >= 2 && (
            <div className="absolute left-20 top-10 h-8 w-24 rounded bg-[#f8c8d0]" />
          )}
        </div>
      )}

      {notebookStage >= 1 && (
        <div className="absolute bottom-48 left-28 h-32 w-44 rotate-[-8deg] rounded-2xl bg-[#fffaf5] p-4 shadow-xl">
          <div className="mb-3 h-3 rounded bg-[#f8c8d0]" />
          <div className="mb-3 h-3 rounded bg-[#dbeac7]" />
          <div className="h-3 rounded bg-[#dbeac7]" />
          {notebookStage >= 3 && (
            <div className="absolute right-4 top-4 h-8 w-8 rounded-full bg-[#ffd36e]" />
          )}
        </div>
      )}

      {penStage >= 1 && (
        <div className="absolute bottom-48 right-36 h-28 w-24">
          <div className="absolute bottom-0 h-20 w-24 rounded-b-2xl rounded-t-md bg-[#f8c8d0] shadow-xl" />
          <div className="absolute bottom-12 left-5 h-20 w-3 rotate-[-12deg] rounded bg-[#3f7d58]" />
          <div className="absolute bottom-12 left-11 h-24 w-3 rounded bg-[#e85d75]" />
          {penStage >= 2 && (
            <div className="absolute bottom-12 right-5 h-20 w-3 rotate-[12deg] rounded bg-[#9caf88]" />
          )}
        </div>
      )}

      {booksStage >= 1 && (
        <div className="absolute bottom-44 left-[330px] h-24 w-36">
          <div className="absolute bottom-0 h-8 w-36 rounded bg-[#e85d75]" />
          <div className="absolute bottom-8 h-8 w-32 rounded bg-[#dbeac7]" />
          {booksStage >= 2 && (
            <div className="absolute bottom-16 h-8 w-28 rounded bg-[#f8c8d0]" />
          )}
        </div>
      )}

      {coffeeStage >= 1 && (
        <div className="absolute bottom-48 right-[310px] h-20 w-20">
          <div className="absolute bottom-0 h-16 w-16 rounded-b-2xl rounded-t-md bg-[#fffaf5] shadow-xl" />
          <div className="absolute right-0 bottom-5 h-8 w-8 rounded-full border-4 border-[#fffaf5]" />
          {coffeeStage >= 2 && (
            <div className="absolute left-6 top-0 h-6 w-3 rounded-full bg-[#c8a982]/60 blur-sm" />
          )}
        </div>
      )}

      {lampStage >= 1 && (
        <div className="absolute bottom-48 left-[70%] h-52 w-32">
          {lampStage >= 2 && (
            <div className="absolute bottom-32 left-[-20px] h-28 w-44 rounded-full bg-[#fff2a8]/40 blur-2xl" />
          )}
          <div className="absolute bottom-0 left-10 h-5 w-24 rounded-full bg-[#3f7d58]" />
          <div className="absolute bottom-5 left-20 h-32 w-3 bg-[#6f8f5f]" />
          <div className="absolute bottom-34 left-4 h-16 w-28 rounded-t-full bg-[#f8c8d0]" />
        </div>
      )}

      {roomLevel >= 4 && (
        <div className="absolute right-20 top-28 h-24 w-44 rounded-2xl bg-white/80 p-4 shadow">
          <div className="h-3 w-28 rounded bg-[#3f7d58]" />
          <div className="mt-3 h-3 w-36 rounded bg-[#f8c8d0]" />
          <div className="mt-3 h-3 w-24 rounded bg-[#9caf88]" />
        </div>
      )}

      {isEmpty && (
        <div className="absolute left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white/85 p-6 text-center shadow-lg">
          <p className="text-lg font-bold text-[#223127]">
            Your study desk is waiting.
          </p>
          <p className="mt-2 text-sm text-[#6b7a70]">
            Complete learning steps to build your focus space.
          </p>
        </div>
      )}
    </div>
  )
}