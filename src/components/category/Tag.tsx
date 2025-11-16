import { TagSlug } from "@/server/hono/schemas/tag.schemas";
import Link from "next/link";

type Props = {
  label: string,
  id: TagSlug;
  currentTagId?: TagSlug;
}

export default function Tag({ label, id, currentTagId }: Props) {
  return (
    <Link
      className={`border px-3 py-1 rounded-lg font-bold ${id === currentTagId && "bg-green-100"}`}
      href={`/tag/${id}`}>
      {label}
    </Link>
  )
}
