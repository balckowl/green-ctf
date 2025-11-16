import type { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import ProblemContainer from "./ProblemContainer";
import { auth } from "@/server/auth";
import { headers } from "next/headers";
import Link from "next/link";

type Props = {
  children: ReactNode
}

export default async function Frame({ children }: Props) {

  const session = await auth.api.getSession({
    headers: await headers()
  })

  return (
    <div className="bg-green-100 p-4">
      <main className="pt-10 h-[calc(100vh-32px)] bg-white rounded-2xl">
        <ProblemContainer>
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs">初心者向き</p>
              <h1 className="font-bold text-3xl">
                <Link href="/">GREEN CTF</Link>
              </h1>
            </div>
            {session && <div className="bg-white border p-1 rounded-full">
              <Avatar className="size-10">
                <AvatarImage src={session.user.image as string} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </div>}
          </div>

          {children}
        </ProblemContainer>
      </main>
    </div>
  )
}
