import TagList from "@/components/category/TagList";
import { authedHono, pubHono } from "@/lib/hono-client";
import { TagSlug } from "@/server/hono/schemas/tag.schemas";
import { headers } from "next/headers";
import Link from "next/link";
import { Check } from "lucide-react"
import Frame from "@/components/layout/Frame";

type Props = {
  params: Promise<{ tagId: TagSlug }>
}

export default async function Page({ params }: Props) {
  const { tagId } = await params

  const [tagsRes, problemsRes] = await Promise.all([
    pubHono.api.hono.tags.$get(),
    authedHono.api.hono.tags[":tagId"].problems.$get({
      param: {
        tagId
      }
    },
      {
        init: {
          headers: await headers()
        }
      })
  ])

  const [tags, problems] = await Promise.all([
    tagsRes.json(),
    problemsRes.json(),
  ]);

  return (
    <Frame>
      <div className="mb-7">
        <TagList tags={tags} currentTagId={tagId} />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {problems.map((pro) => (
          <Link
            href={`/problem/${pro.id}`}
            className="p-3 border relative bg-white flex justify-between rounded-xl"
            key={pro.id}
          >
            {pro.solved && <p
              className="bg-green-500 shadow-sm flex font-bold text-white items-center absolute gap-0.5 text-sm rounded-sm px-1 -rotate-6 -top-3 -left-3"
            >
              <Check size={15} /> CLEAR
            </p>}
            <p>{pro.title}</p>
            <p>{pro.points}</p>
          </Link>
        ))}
        {problems.length === 0 && (
          <div>まだ問題がありません。</div>
        )}
      </div>
    </Frame>
  )
}
