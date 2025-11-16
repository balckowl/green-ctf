"use client"

import { useForm } from "react-hook-form";
import { Button } from "./ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage
} from "./ui/form";
import { Input } from "./ui/input";
import { authedHono, pubHono } from "@/lib/hono-client";
import * as v from "valibot"
import { FlagSchema } from "@/server/hono/schemas/problem.schemas";
import { useState } from "react";
import { valibotResolver } from "@hookform/resolvers/valibot"

type Props = {
  problemId: string;
}

type FormSchemaType = v.InferOutput<typeof FlagSchema>

export default function AnswerForm({ problemId }: Props) {

  const form = useForm<FormSchemaType>({
    resolver: valibotResolver(FlagSchema),
    defaultValues: {
      flag: ""
    }
  })

  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  const onSubmit = async (formData: FormSchemaType) => {

    const res = await authedHono.api.hono.problems[":problemId"].submit.$post({
      json: {
        flag: formData.flag
      },
      param: {
        problemId
      }
    })

    if (res.status === 404) {
      throw Error("エラーです。")
    }

    const data = await res.json()
    setIsCorrect(data.correct)

    form.reset()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="flag"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="flag{こんばんは}"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {isCorrect === true && <div className="bg-green-200 p-3 rounded-lg">Correct</div>}
        {isCorrect === false && <div className="bg-red-200 p-3 rounded-lg">Wrong</div>}
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}
