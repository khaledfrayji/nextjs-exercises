'use client'
import { useState } from "react"

type LikeButtonProps = {
    initialLikes: number;
}

const LikeButton = ({initialLikes} : LikeButtonProps) => {
    const [likes, setLikes] = useState<number>(initialLikes)
  return (
    <div>
        <button  onClick={() => setLikes(likes+1) }
          
            aria-label={`Like (${likes} likes)`}
            className="group flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 px-3 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
        >
            <span aria-hidden="true" className="transition group-hover:scale-125">♥</span>
            <span className="tabular-nums">{likes}</span>
        </button>
    </div>
  )
}

export default LikeButton
