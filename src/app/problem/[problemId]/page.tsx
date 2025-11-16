import AnswerForm from "@/components/AnswerForm";
import Tag from "@/components/category/Tag";
import Frame from "@/components/layout/Frame";
import { markdownToHtml } from "@/functions/mdToHtml";
import { authedHono } from "@/lib/hono-client"
import { Check } from "lucide-react";
import { headers } from "next/headers";
import styles from "./problem.module.css";
import "highlight.js/styles/github-dark.css";

type Props = {
  params: Promise<{ problemId: string }>
}

export default async function Page({ params }: Props) {
  const { problemId } = await params

  const res = await authedHono.api.hono.problems[":problemId"].$get({
    param: {
      problemId
    }
  },
    {
      init: {
        headers: await headers()
      }
    }
  );

  if (res.status === 404) {
    return <div>ページがないです。</div>
  }

  const problem = await res.json();
  const html = await markdownToHtml(problem.content)

  return (
    <Frame>
      <div className="flex items-center gap-2 mb-5">
        <h1 className="font-bold text-xl">{problem.title}</h1>
        {problem.solved && <p
          className="bg-green-500 flex font-bold text-white items-center gap-0.5 text-sm rounded-sm px-1"
        >
          <Check size={15} /> CLEAR
        </p>}
      </div>
      <div dangerouslySetInnerHTML={{ __html: html }} className={`mb-5 ${styles.post}`} />
      <div className="flex items-center gap-3 mb-5">
        <Tag
          label={problem.tag.label}
          id={problem.tag.id}
        />
        <div className="flex items-center gap-2">
          <p>Created by</p>
          <img
            src={problem.author.image}
            width={35}
            height={35}
            className="rounded-full"
          />
          <p>{problem.author.name}</p>
        </div>
      </div>
      <AnswerForm problemId={problemId} />
    </Frame>
  )
}
