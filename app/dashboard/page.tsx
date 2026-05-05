"use client"

import { AnnotationCard } from "@/components/common/AnnotationCard"
import FeedCard from "@/components/common/FeedCard"
import ContractFlagger from "@/components/sections/contract-flagger"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { MOCK_CODE } from "@/data/mock-code"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { BroadcastIcon, CodeSimpleIcon, CrosshairIcon } from "@phosphor-icons/react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

const flagSchema = z.object({
  category: z.string().min(1, "Category is required"),
  severity: z.string().min(1, "Severity is required"),
  rootCause: z.string().min(5, "Please provide a more detailed analysis"),
})

type FlagFormValues = z.infer<typeof flagSchema>

export interface Flag extends FlagFormValues {
  startLine: number
  endLine: number
}

export interface LineSelection {
  start: number
  end: number
}

const DashboardPage = () => {
  const [flags, setFlags] = useState<Flag[]>([])
  const [selection, setSelection] = useState<LineSelection | null>(null)

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<FlagFormValues>({
    resolver: zodResolver(flagSchema),
    defaultValues: {
      category: "",
      severity: "",
      rootCause: "",
    },
  })

  const onSubmit = (data: FlagFormValues) => {
    if (!selection) return

    const newFlag: Flag = {
      ...data,
      startLine: selection.start,
      endLine: selection.end,
    }

    setFlags([...flags, newFlag])

    setSelection(null)
    reset()
    window.getSelection()?.removeAllRanges()
  }

  return (
    <div className="flex h-full w-full gap-6">
      <section className="flex shrink-0 basis-[20%] flex-col rounded-xl border border-mist-700 bg-mist-900">
        <div className="flex items-center gap-2 px-6 py-3 font-bold text-mist-400">
          <BroadcastIcon size={20} />
          <h2 className="text-sm">LIVE FEED</h2>
        </div>
        <div className="grow space-y-3 overflow-y-auto border-t border-mist-700 p-6">
          {[...Array(10)].map((_, index) => (
            <FeedCard key={index} />
          ))}
        </div>
      </section>

      <ContractFlagger {...{ flags, selection, setFlags, setSelection }} />

      <section className="flex shrink-0 basis-[30%] flex-col gap-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full basis-[40%] rounded-xl border border-mist-700 bg-mist-900"
        >
          <div className="px-6 py-3 text-sm flex items-center gap-2 font-bold text-mist-400 uppercase">
            <CrosshairIcon size={20}/>
            <h2>Annotate Contract</h2>
          </div>
          <div className="space-y-4 border-t border-mist-700 p-6">
            {/* Category Select */}
            <Field>
              <FieldLabel>Category</FieldLabel>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={!selection}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="logic">Logic Error</SelectItem>
                        <SelectItem value="security">Security</SelectItem>
                        <SelectItem value="optimization">
                          Optimization
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>

            <Field>
              <FieldLabel>Severity</FieldLabel>
              <Controller
                name="severity"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={!selection}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="rootCause">Root Cause Analysis</FieldLabel>
              <Controller
                name="rootCause"
                control={control}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    id="rootCause"
                    placeholder="Type your analysis here."
                    disabled={!selection}
                  />
                )}
              />
            </Field>

            <Button
              type="submit"
              disabled={!selection || !isValid}
              className="mt-4 w-full"
            >
              Commit Annotation
            </Button>
          </div>
        </form>

        <div className="h-full flex flex-col w-full grow-0 basis-[60%] overflow-auto rounded-xl border border-mist-700 bg-mist-900">
          <div className="z-10 text-sm flex items-center gap-2 border-b border-mist-700 bg-mist-900 px-6 py-3 font-bold text-mist-400 uppercase">
            <CodeSimpleIcon size={20} />
            <h2>Annotated codes</h2>
          </div>

          <div className="grow overflow-y-auto space-y-4 p-6">
            {flags.length === 0 ? (
              <div className="flex h-[30dvh] items-center justify-center py-10 text-center text-sm font-medium text-mist-500 italic">
                No annotations yet.
              </div>
            ) : (
              flags.map((flag, index) => (
                <AnnotationCard
                  key={index}
                  flag={flag}
                  sourceCode={MOCK_CODE}
                />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage
