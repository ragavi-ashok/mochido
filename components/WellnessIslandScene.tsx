type WellnessIslandSceneProps = {
  assetStages: Record<string, number>
  roomLevel: number
}

export default function WellnessIslandScene({
  assetStages,
  roomLevel,
}: WellnessIslandSceneProps) {
  const stageFor = (assetName: string) => {
    const match = Object.entries(assetStages).find(([asset]) =>
      asset.toLowerCase().includes(assetName.toLowerCase())
    )

    return match ? Math.min(match[1], 5) : 0
  }

  const waterStage = stageFor("Water Spring")
  const yogaStage = stageFor("Yoga Mat")
  const pathStage = stageFor("Walking Path")
  const treeStage = stageFor("Fruit Tree")
  const hammockStage = stageFor("Hammock")
  const sunriseStage = stageFor("Sunrise Glow")

  const isEmpty =
    waterStage === 0 &&
    yogaStage === 0 &&
    pathStage === 0 &&
    treeStage === 0 &&
    hammockStage === 0 &&
    sunriseStage === 0

  return (
    <div className="relative mx-auto h-[620px] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#dbeac7] bg-[#f6faef] shadow-inner">
      <div className="absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-[#dff5ff] to-[#fffaf5]" />
      <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-b from-[#dbeac7] to-[#9caf88]" />

      {sunriseStage >= 1 && (
        <div className="absolute left-1/2 top-12 h-28 w-28 -translate-x-1/2 rounded-full bg-[#ffd36e] shadow-[0_0_80px_rgba(255,211,110,0.65)]" />
      )}

      {sunriseStage >= 3 && (
        <>
          <div className="absolute left-24 top-20 h-12 w-32 rounded-full bg-white/70" />
          <div className="absolute right-28 top-28 h-10 w-28 rounded-full bg-white/70" />
        </>
      )}

      {roomLevel >= 2 && (
        <div className="absolute bottom-20 right-16 h-32 w-44 rounded-full bg-[#cfe5b8]" />
      )}

      {roomLevel >= 3 && (
        <div className="absolute bottom-24 left-16 h-20 w-28 rounded-3xl bg-[#fffaf5]/80 shadow" />
      )}

      {roomLevel >= 4 && (
        <div className="absolute bottom-28 right-24 h-8 w-40 rounded-full bg-[#8ab6a9]" />
      )}

      {waterStage >= 1 && (
        <div className="absolute bottom-28 left-1/2 h-36 w-72 -translate-x-1/2 rounded-full bg-[#8ab6d6] shadow-inner">
          <div className="absolute left-12 top-8 h-16 w-48 rounded-full bg-[#bde7f5]" />
          {waterStage >= 2 && (
            <>
              <div className="absolute left-8 bottom-10 h-8 w-12 rounded-full bg-[#7f9a70]" />
              <div className="absolute right-10 bottom-12 h-8 w-14 rounded-full bg-[#7f9a70]" />
            </>
          )}
          {waterStage >= 3 && (
            <div className="absolute left-1/2 top-[-30px] h-20 w-10 -translate-x-1/2 rounded-full bg-[#bde7f5]" />
          )}
        </div>
      )}

      {pathStage >= 1 && (
        <div className="absolute bottom-8 left-1/2 h-44 w-48 -translate-x-1/2 rounded-t-full border-t-[28px] border-[#d6b994]" />
      )}

      {pathStage >= 2 && (
        <>
          <div className="absolute bottom-36 left-[44%] h-8 w-12 rounded-full bg-[#fffaf5]" />
          <div className="absolute bottom-24 left-[52%] h-8 w-12 rounded-full bg-[#fffaf5]" />
          <div className="absolute bottom-14 left-[45%] h-8 w-12 rounded-full bg-[#fffaf5]" />
        </>
      )}

      {yogaStage >= 1 && (
        <div className="absolute bottom-36 left-28 h-20 w-44 rounded-3xl bg-[#f8c8d0] shadow-lg">
          {yogaStage >= 2 && (
            <div className="absolute left-5 top-5 h-10 w-20 rounded-2xl bg-[#fffaf5]" />
          )}
          {yogaStage >= 3 && (
            <div className="absolute right-5 top-5 h-10 w-10 rounded-xl bg-[#9caf88]" />
          )}
        </div>
      )}

      {treeStage >= 1 && (
        <div className="absolute bottom-32 right-24 h-60 w-44">
          <div className="absolute bottom-0 left-20 h-32 w-5 rounded bg-[#6b4f3a]" />
          <div className="absolute bottom-24 left-8 h-28 w-28 rounded-full bg-[#3f7d58]" />
          <div className="absolute bottom-32 left-24 h-24 w-24 rounded-full bg-[#9caf88]" />
          {treeStage >= 2 && (
            <>
              <div className="absolute bottom-40 left-20 h-4 w-4 rounded-full bg-[#e85d75]" />
              <div className="absolute bottom-32 left-36 h-4 w-4 rounded-full bg-[#e85d75]" />
              <div className="absolute bottom-48 left-30 h-4 w-4 rounded-full bg-[#e85d75]" />
            </>
          )}
        </div>
      )}

      {hammockStage >= 1 && (
        <div className="absolute bottom-30 left-[58%] h-40 w-72">
          <div className="absolute bottom-0 left-0 h-40 w-4 rounded bg-[#6b4f3a]" />
          <div className="absolute bottom-0 right-0 h-40 w-4 rounded bg-[#6b4f3a]" />
          <div className="absolute bottom-14 left-8 h-12 w-56 rounded-b-full bg-[#f8c8d0] shadow-lg" />
          {hammockStage >= 2 && (
            <div className="absolute bottom-18 left-24 h-8 w-16 rounded-xl bg-[#fffaf5]" />
          )}
        </div>
      )}

      {isEmpty && (
        <div className="absolute left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white/85 p-6 text-center shadow-lg">
          <p className="text-lg font-bold text-[#223127]">
            Your wellness island is waiting.
          </p>
          <p className="mt-2 text-sm text-[#6b7a70]">
            Complete tiny steps to grow calm spaces.
          </p>
        </div>
      )}
    </div>
  )
}