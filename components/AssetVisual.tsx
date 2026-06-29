export default function AssetVisual({ asset }: { asset: string }) {
  const name = asset.toLowerCase()

  if (name.includes("lamp") || name.includes("desk lamp")) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-end">
        <div className="h-8 w-16 rounded-t-full bg-[#f8c8d0]" />
        <div className="h-8 w-2 bg-[#9caf88]" />
        <div className="h-2 w-14 rounded-full bg-[#3f7d58]" />
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("sofa")) {
    return (
      <div className="mx-auto flex h-28 w-36 flex-col items-center justify-end">
        <div className="relative h-14 w-32 rounded-2xl bg-[#9caf88]">
          <div className="absolute left-2 top-3 h-7 w-12 rounded-xl bg-[#dbeac7]" />
          <div className="absolute right-2 top-3 h-7 w-12 rounded-xl bg-[#dbeac7]" />
        </div>
        <div className="flex w-28 justify-between">
          <div className="h-3 w-3 rounded-full bg-[#3f7d58]" />
          <div className="h-3 w-3 rounded-full bg-[#3f7d58]" />
        </div>
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("rug")) {
    return (
      <div className="mx-auto flex h-28 w-36 flex-col items-center justify-center">
        <div className="h-14 w-32 rounded-full bg-[#f8c8d0] shadow-inner" />
        <p className="mt-4 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("plant") || name.includes("fruit tree")) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-end">
        <div className="relative h-14 w-20">
          <div className="absolute left-2 top-3 h-9 w-9 rounded-full bg-[#9caf88]" />
          <div className="absolute right-2 top-0 h-10 w-10 rounded-full bg-[#3f7d58]" />
          <div className="absolute left-8 top-7 h-9 w-2 bg-[#6f8f5f]" />
        </div>
        <div className="h-8 w-14 rounded-b-xl rounded-t-md bg-[#e85d75]" />
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("window")) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-center">
        <div className="grid h-16 w-20 grid-cols-2 gap-1 rounded-xl border-4 border-[#9caf88] bg-[#f6faef] p-1">
          <div className="rounded bg-[#fffaf5]" />
          <div className="rounded bg-[#fffaf5]" />
          <div className="rounded bg-[#fffaf5]" />
          <div className="rounded bg-[#fffaf5]" />
        </div>
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("bookshelf") || name.includes("books")) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-end">
        <div className="flex h-16 w-24 items-end gap-1 rounded-xl bg-[#dbeac7] p-2">
          <div className="h-10 w-3 rounded bg-[#e85d75]" />
          <div className="h-12 w-3 rounded bg-[#9caf88]" />
          <div className="h-8 w-3 rounded bg-[#f8c8d0]" />
          <div className="h-11 w-3 rounded bg-[#3f7d58]" />
        </div>
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("water spring")) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-center">
        <div className="relative h-16 w-24">
          <div className="absolute bottom-0 left-3 h-8 w-16 rounded-full bg-[#dbeac7]" />
          <div className="absolute bottom-3 left-7 h-6 w-10 rounded-full bg-[#9caf88]" />
          <div className="absolute left-10 top-0 h-8 w-4 rounded-full bg-[#f8c8d0]" />
        </div>
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("yoga mat")) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-center">
        <div className="h-12 w-28 rounded-2xl bg-[#9caf88]" />
        <p className="mt-4 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("walking path") || name.includes("career road")) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-center">
        <div className="h-16 w-28 rounded-full border-b-8 border-[#9caf88]" />
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("hammock")) {
    return (
      <div className="mx-auto flex h-28 w-36 flex-col items-center justify-center">
        <div className="relative h-16 w-32">
          <div className="absolute left-2 top-0 h-16 w-2 bg-[#3f7d58]" />
          <div className="absolute right-2 top-0 h-16 w-2 bg-[#3f7d58]" />
          <div className="absolute bottom-4 left-6 h-6 w-20 rounded-b-full bg-[#f8c8d0]" />
        </div>
        <p className="text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("sunrise")) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-center">
        <div className="relative h-16 w-28 overflow-hidden rounded-b-full bg-[#f8c8d0]">
          <div className="absolute bottom-[-20px] left-8 h-12 w-12 rounded-full bg-[#e85d75]" />
        </div>
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (
    name.includes("resume") ||
    name.includes("portfolio") ||
    name.includes("office") ||
    name.includes("spotlight")
  ) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-end">
        <div className="h-16 w-16 rounded-t-2xl bg-[#9caf88]" />
        <div className="h-4 w-28 rounded-t-xl bg-[#3f7d58]" />
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (name.includes("bridge") || name.includes("networking")) {
    return (
      <div className="mx-auto flex h-28 w-36 flex-col items-center justify-center">
        <div className="h-12 w-28 rounded-t-full border-t-8 border-[#3f7d58]" />
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  if (
    name.includes("notebook") ||
    name.includes("pen") ||
    name.includes("laptop") ||
    name.includes("coffee")
  ) {
    return (
      <div className="mx-auto flex h-28 w-32 flex-col items-center justify-end">
        <div className="h-10 w-24 rounded-xl bg-[#f8c8d0]" />
        <div className="mt-1 h-3 w-28 rounded-full bg-[#9caf88]" />
        <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
      </div>
    )
  }

  return (
    <div className="mx-auto flex h-28 w-32 flex-col items-center justify-center">
      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#dbeac7] to-[#f8c8d0]" />
      <p className="mt-3 text-xs font-bold text-[#223127]">{asset}</p>
    </div>
  )
}