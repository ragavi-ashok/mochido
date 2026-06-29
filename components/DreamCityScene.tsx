type DreamCitySceneProps = {
  assetStages: Record<string, number>
  roomLevel: number
}

export default function DreamCityScene({
  assetStages,
  roomLevel,
}: DreamCitySceneProps) {
  const stageFor = (assetName: string) => {
    const match = Object.entries(assetStages).find(([asset]) =>
      asset.toLowerCase().includes(assetName.toLowerCase())
    )

    return match ? Math.min(match[1], 5) : 0
  }

  const resumeStage = stageFor("Resume Building")
  const portfolioStage = stageFor("Portfolio Tower")
  const interviewStage = stageFor("Interview Spotlight")
  const roadStage = stageFor("Career Road")
  const officeStage = stageFor("Office Light")
  const bridgeStage = stageFor("Networking Bridge")

  const isEmpty =
    resumeStage === 0 &&
    portfolioStage === 0 &&
    interviewStage === 0 &&
    roadStage === 0 &&
    officeStage === 0 &&
    bridgeStage === 0

  return (
    <div className="relative mx-auto h-[620px] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#dbeac7] bg-[#f7fbff] shadow-inner">
      <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-[#dff5ff] to-[#fffaf5]" />
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-[#e9e4d8] to-[#b9aa92]" />

      {roomLevel >= 2 && (
        <div className="absolute left-12 top-28 h-56 w-24 rounded-t-3xl bg-[#dbeac7] shadow-lg" />
      )}

      {resumeStage >= 1 && (
        <div className="absolute bottom-32 left-24 h-56 w-28 rounded-t-3xl bg-[#9caf88] shadow-xl">
          <div className="mx-auto mt-6 h-8 w-16 rounded bg-[#fffaf5]" />
          {resumeStage >= 2 && (
            <div className="mx-auto mt-4 h-20 w-16 rounded bg-[#f8c8d0]" />
          )}
        </div>
      )}

      {portfolioStage >= 1 && (
        <div className="absolute bottom-32 left-[260px] h-72 w-32 rounded-t-3xl bg-[#3f7d58] shadow-xl">
          <div className="grid grid-cols-2 gap-3 p-5">
            <div className="h-8 rounded bg-[#fffaf5]" />
            <div className="h-8 rounded bg-[#fffaf5]" />
            <div className="h-8 rounded bg-[#f8c8d0]" />
            <div className="h-8 rounded bg-[#fffaf5]" />
          </div>
          {portfolioStage >= 3 && (
            <div className="absolute -top-8 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-[#ffd36e]" />
          )}
        </div>
      )}

      {officeStage >= 1 && (
        <div className="absolute bottom-32 right-28 h-64 w-40 rounded-t-3xl bg-[#8eaa78] shadow-xl">
          <div className="grid grid-cols-3 gap-3 p-5">
            {Array.from({ length: officeStage >= 3 ? 12 : 6 }).map((_, i) => (
              <div key={i} className="h-8 rounded bg-[#fff2a8]" />
            ))}
          </div>
        </div>
      )}

      {roadStage >= 1 && (
        <div className="absolute bottom-0 left-1/2 h-40 w-[360px] -translate-x-1/2 rounded-t-full bg-[#6b6b6b]">
          <div className="absolute left-1/2 top-4 h-28 w-3 -translate-x-1/2 rounded bg-[#fffaf5]" />
        </div>
      )}

      {bridgeStage >= 1 && (
        <div className="absolute bottom-24 left-1/2 h-32 w-[620px] -translate-x-1/2">
          <div className="absolute bottom-12 h-8 w-full rounded-full bg-[#f8c8d0] shadow-lg" />
          {bridgeStage >= 2 && (
            <>
              <div className="absolute bottom-0 left-16 h-24 w-4 bg-[#e85d75]" />
              <div className="absolute bottom-0 right-16 h-24 w-4 bg-[#e85d75]" />
            </>
          )}
        </div>
      )}

      {interviewStage >= 1 && (
        <div className="absolute bottom-32 left-1/2 h-52 w-52 -translate-x-1/2">
          <div className="absolute bottom-0 left-1/2 h-24 w-28 -translate-x-1/2 rounded-3xl bg-[#fffaf5] shadow-xl" />
          <div className="absolute bottom-28 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-[#ffd36e]/60 blur-2xl" />
          {interviewStage >= 2 && (
            <div className="absolute bottom-28 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-[#f8c8d0]" />
          )}
        </div>
      )}

      {roomLevel >= 4 && (
        <div className="absolute left-1/2 top-16 rounded-full bg-[#fffaf5]/90 px-5 py-3 text-sm font-bold text-[#3f7d58] shadow">
          City expanded
        </div>
      )}

      {isEmpty && (
        <div className="absolute left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white/85 p-6 text-center shadow-lg">
          <p className="text-lg font-bold text-[#223127]">
            Your dream city is waiting.
          </p>
          <p className="mt-2 text-sm text-[#6b7a70]">
            Complete career steps to build your future skyline.
          </p>
        </div>
      )}
    </div>
  )
}