import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import ProblemContainer from "./ProblemContainer";

export default function Header() {
  return (
    <header className="h-15">
      <ProblemContainer
        className="flex items-center justify-between h-full"
      >
        <h1 className="font-bold">Shadow Cat CTF</h1>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </ProblemContainer>
    </header>
  )
}
