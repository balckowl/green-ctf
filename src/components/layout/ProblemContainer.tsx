import type { ReactNode } from "react"
import { twMerge } from "tailwind-merge"

type Props = {
  children: ReactNode
  className?: string
}

export default function ProblemContainer({ children, className }: Props) {
  return (
    <div className={`${twMerge(className, "max-w-200 mx-auto px-3")}`}>
      {children}
    </div>
  )
}
