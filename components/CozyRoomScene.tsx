type CozyRoomSceneProps = {
  assetStages: Record<string, number>
  roomLevel: number
}

export default function CozyRoomScene({
  assetStages,
  roomLevel,
}: CozyRoomSceneProps) {
  const stageFor = (assetName: string) => {
    const match = Object.entries(assetStages).find(([asset]) =>
      asset.toLowerCase().includes(assetName.toLowerCase())
    )

    return match ? Math.min(match[1], 5) : 0
  }

  const lampStage = stageFor("Lamp")
  const sofaStage = stageFor("Sofa")
  const rugStage = stageFor("Rug")
  const plantStage = stageFor("Plant")
  const windowStage = stageFor("Window")
  const bookshelfStage = stageFor("Bookshelf")

  const isEmpty =
    lampStage === 0 &&
    sofaStage === 0 &&
    rugStage === 0 &&
    plantStage === 0 &&
    windowStage === 0 &&
    bookshelfStage === 0

  return (
    <div className="relative mx-auto h-[620px] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#dbeac7] bg-[#fff7f2] shadow-inner">
      {/* Back wall */}
      <div className="absolute inset-x-0 top-0 h-[68%] bg-gradient-to-b from-[#fff8f5] via-[#fff4f6] to-[#fffaf5]" />

      {/* Floor */}
      <div className="absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-b from-[#ead8bf] to-[#d6b994]" />

      {/* Baseboard */}
      <div className="absolute left-0 right-0 top-[64%] h-4 bg-[#c8a982]" />

      {/* Room level 2: expanded wall space */}
      {roomLevel >= 2 && (
        <div className="absolute right-6 top-8 rounded-full bg-[#f8c8d0]/30 px-4 py-2 text-xs font-bold text-[#7f3040]">
          Room expanded
        </div>
      )}

      {/* Room level 3: reading corner */}
      {roomLevel >= 3 && (
        <div className="absolute bottom-28 left-10 h-40 w-36">
          <div className="absolute bottom-0 left-2 h-24 w-28 rounded-3xl bg-[#f8c8d0] shadow-lg" />
          <div className="absolute bottom-16 left-8 h-20 w-20 rounded-3xl bg-[#ffd8df]" />
          <div className="absolute bottom-[-8px] left-8 h-4 w-4 rounded-full bg-[#6b4f3a]" />
          <div className="absolute bottom-[-8px] right-8 h-4 w-4 rounded-full bg-[#6b4f3a]" />
        </div>
      )}

      {/* Room level 4: extra wall shelves */}
      {roomLevel >= 4 && (
        <div className="absolute left-[300px] top-24 h-20 w-52">
          <div className="h-3 w-52 rounded-full bg-[#9caf88]" />
          <div className="mt-3 flex gap-3">
            <div className="h-10 w-8 rounded-lg bg-[#f8c8d0]" />
            <div className="h-12 w-8 rounded-lg bg-[#dbeac7]" />
            <div className="h-8 w-8 rounded-lg bg-[#e85d75]/70" />
          </div>
        </div>
      )}

      {/* Room level 5: warm glow */}
      {roomLevel >= 5 && (
        <div className="absolute inset-0 bg-[#fff2c7]/25" />
      )}

      {/* Wall art from sofa consistency */}
      {sofaStage >= 5 && (
        <div className="absolute left-20 top-20 h-28 w-20 rounded-xl border-4 border-[#d6c3ad] bg-white/70 p-3 shadow">
          <div className="h-full w-full rounded-lg bg-[#f8c8d0]/50" />
        </div>
      )}

      {/* Window */}
      {windowStage >= 1 && (
        <div className="absolute right-24 top-16 h-40 w-48 rounded-2xl border-8 border-[#6f8f5f] bg-[#eaf7ff] shadow-lg">
          <div className="absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 bg-[#6f8f5f]" />
          <div className="absolute left-0 top-1/2 h-2 w-full -translate-y-1/2 bg-[#6f8f5f]" />

          {windowStage >= 2 && (
            <>
              <div className="absolute -left-8 -top-2 h-44 w-8 rounded-b-2xl bg-[#f8c8d0]/70" />
              <div className="absolute -right-8 -top-2 h-44 w-8 rounded-b-2xl bg-[#f8c8d0]/70" />
            </>
          )}

          {windowStage >= 3 && (
            <div className="absolute right-5 top-5 h-10 w-10 rounded-full bg-[#ffd36e]" />
          )}

          {windowStage >= 4 && (
            <>
              <div className="absolute left-5 top-9 h-7 w-14 rounded-full bg-white/80" />
              <div className="absolute right-5 top-20 h-6 w-16 rounded-full bg-white/80" />
            </>
          )}
        </div>
      )}

      {/* Bookshelf */}
      {bookshelfStage >= 1 && (
        <div className="absolute left-16 top-48 h-48 w-32 rounded-2xl bg-[#9caf88] p-3 shadow-xl">
          <div className="mb-3 h-2 rounded bg-[#6f8f5f]" />

          <div className="mb-3 flex h-12 items-end gap-2 rounded bg-[#dbeac7] p-2">
            <div className="h-8 w-3 rounded bg-[#e85d75]" />
            <div className="h-10 w-3 rounded bg-[#fffaf5]" />
            <div className="h-7 w-3 rounded bg-[#3f7d58]" />
            {bookshelfStage >= 2 && (
              <div className="h-9 w-3 rounded bg-[#f8c8d0]" />
            )}
          </div>

          <div className="mb-3 flex h-12 items-end gap-2 rounded bg-[#dbeac7] p-2">
            <div className="h-10 w-3 rounded bg-[#3f7d58]" />
            <div className="h-7 w-3 rounded bg-[#e85d75]" />
            {bookshelfStage >= 3 && (
              <div className="h-9 w-3 rounded bg-[#f8c8d0]" />
            )}
            {bookshelfStage >= 4 && (
              <div className="h-6 w-3 rounded bg-[#fffaf5]" />
            )}
          </div>

          <div className="h-10 rounded bg-[#dbeac7]">
            {bookshelfStage >= 5 && (
              <div className="mx-auto h-8 w-8 rounded-full bg-[#f8c8d0]" />
            )}
          </div>
        </div>
      )}

      {/* Rug */}
      {rugStage >= 1 && (
        <div className="absolute bottom-14 left-1/2 h-28 w-[480px] -translate-x-1/2 rounded-full bg-[#f8c8d0] shadow-inner">
          {rugStage >= 2 && (
            <div className="absolute left-12 top-6 h-16 w-[380px] rounded-full border-4 border-[#e85d75]/25" />
          )}
        </div>
      )}

      {/* Floor cushion */}
      {rugStage >= 3 && (
        <div className="absolute bottom-28 left-[190px] h-16 w-16 rounded-2xl bg-[#fffaf5] shadow-md" />
      )}

      {/* Coffee table */}
      {rugStage >= 4 && (
        <div className="absolute bottom-24 left-1/2 h-24 w-52 -translate-x-1/2">
          <div className="absolute bottom-8 left-0 h-14 w-52 rounded-full bg-[#fffaf5] shadow-xl" />
          <div className="absolute bottom-4 left-10 h-10 w-3 rounded-full bg-[#6b4f3a]" />
          <div className="absolute bottom-4 right-10 h-10 w-3 rounded-full bg-[#6b4f3a]" />
        </div>
      )}

      {/* Sofa */}
      {sofaStage >= 1 && (
        <div className="absolute bottom-36 left-1/2 h-40 w-[430px] -translate-x-1/2">
          <div className="absolute bottom-16 left-12 h-24 w-[340px] rounded-[2rem] bg-[#a8b995] shadow-xl" />
          <div className="absolute bottom-0 left-8 h-28 w-[360px] rounded-[2rem] bg-[#9caf88] shadow-xl" />
          <div className="absolute bottom-0 left-0 h-28 w-20 rounded-3xl bg-[#7f9a70]" />
          <div className="absolute bottom-0 right-0 h-28 w-20 rounded-3xl bg-[#7f9a70]" />

          {sofaStage >= 2 && (
            <>
              <div className="absolute bottom-[82px] left-[104px] h-16 w-24 rounded-2xl bg-[#eef4e6]" />
              <div className="absolute bottom-[82px] right-[104px] h-16 w-24 rounded-2xl bg-[#fffaf5]" />
            </>
          )}

          {sofaStage >= 3 && (
            <div className="absolute bottom-[28px] left-[150px] h-20 w-36 rounded-2xl bg-[#f8c8d0]/90 shadow" />
          )}

          <div className="absolute bottom-[-10px] left-24 h-5 w-5 rounded-full bg-[#3f7d58]" />
          <div className="absolute bottom-[-10px] right-24 h-5 w-5 rounded-full bg-[#3f7d58]" />
        </div>
      )}

      {/* Side table */}
      {sofaStage >= 4 && (
        <div className="absolute bottom-36 right-[210px] h-24 w-24">
          <div className="absolute bottom-10 h-12 w-20 rounded-full bg-[#fffaf5] shadow-lg" />
          <div className="absolute bottom-0 left-8 h-12 w-3 rounded-full bg-[#6b4f3a]" />
          <div className="absolute bottom-20 left-6 h-5 w-8 rounded-full bg-[#dbeac7]" />
        </div>
      )}

      {/* Lamp */}
      {lampStage >= 1 && (
        <div className="absolute bottom-36 left-36 h-52 w-28">
          {lampStage >= 2 && (
            <div className="absolute bottom-28 left-[-10px] h-24 w-40 rounded-full bg-[#fff2a8]/40 blur-2xl" />
          )}

          <div className="absolute bottom-0 left-8 h-4 w-20 rounded-full bg-[#3f7d58]" />
          <div className="absolute bottom-4 left-[68px] h-32 w-3 bg-[#6f8f5f]" />
          <div className="absolute bottom-32 left-3 h-16 w-28 rounded-t-full bg-[#f8c8d0]" />
          <div className="absolute bottom-32 left-10 h-16 w-14 rounded-t-full bg-[#ffd8df]" />
        </div>
      )}

      {/* Book near lamp */}
      {lampStage >= 3 && (
        <div className="absolute bottom-28 left-52 h-4 w-20 rounded bg-[#9caf88] shadow" />
      )}

      {/* Candle near lamp */}
      {lampStage >= 4 && (
        <div className="absolute bottom-32 left-60 h-8 w-5 rounded-full bg-[#fff2a8] shadow-lg" />
      )}

      {/* Plant */}
      {plantStage >= 1 && (
        <div className="absolute bottom-32 right-28 h-52 w-36">
          <div
            className={`absolute bottom-0 left-10 rounded-b-2xl rounded-t-md bg-[#e85d75] ${
              plantStage >= 5 ? "h-20 w-24" : "h-16 w-20"
            }`}
          />
          <div className="absolute bottom-14 left-20 h-24 w-3 bg-[#6f8f5f]" />

          <div className="absolute bottom-[120px] left-4 h-20 w-20 rounded-full bg-[#9caf88]" />

          {plantStage >= 2 && (
            <div className="absolute bottom-[136px] left-20 h-24 w-24 rounded-full bg-[#3f7d58]" />
          )}

          {plantStage >= 3 && (
            <div className="absolute bottom-[88px] right-0 h-[72px] w-[72px] rounded-full bg-[#8eaa78]" />
          )}

          {plantStage >= 4 && (
            <div className="absolute bottom-[180px] left-[72px] h-8 w-8 rounded-full bg-[#f8c8d0]" />
          )}
        </div>
      )}

      {/* Empty state */}
      {isEmpty && (
        <div className="absolute left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white/85 p-6 text-center shadow-lg">
          <p className="text-lg font-bold text-[#223127]">
            Your cozy room is waiting.
          </p>
          <p className="mt-2 text-sm text-[#6b7a70]">
            Complete tiny steps to add furniture and warmth.
          </p>
        </div>
      )}
    </div>
  )
}