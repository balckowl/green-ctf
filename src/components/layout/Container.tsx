import type { ReactNode } from "react"
import { twMerge } from "tailwind-merge"

type Props = {
  children: ReactNode
  className?: string
}

export default function Container({ children, className }: Props) {
  return (
    <div className={`${twMerge(className, "container mx-auto ")}`}>
      {children}
    </div>
  )
}
