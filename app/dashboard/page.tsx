'use client'

import ContractFlagger from '@/components/sections/contract-flagger'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { WarningIcon } from '@phosphor-icons/react'
import { useState } from 'react'

export interface Flag {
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

  const addFlag = () => {
      if (selection) {
        setFlags([
          ...flags,
          { startLine: selection.start, endLine: selection.end },
        ])
        setSelection(null)
        window.getSelection()?.removeAllRanges()
      }
  }

  console.log(flags)

  return (
    <div className="flex h-[80dvh] w-full gap-6">
      <section className="flex basis-[20%] flex-col rounded-xl border border-mist-700 bg-mist-900">
        <h2 className="px-6 py-3 font-bold text-mist-400">LIVE FEED</h2>
        <div className="grow space-y-3 overflow-y-auto border-t border-mist-700 p-6">
          {[...Array(10)].map((_, index) => (
            <div
              key={index}
              className="flex gap-3 rounded-lg border border-yellow-500 bg-yellow-600/30 p-3 text-yellow-500"
            >
              <WarningIcon size={20} />
              <div className="grow text-xs text-yellow-100/60">
                <h3 className="mb-1 text-sm font-semibold text-yellow-500">
                  Anomolous Flow
                </h3>
                <p>Protocol: [EVM] Protocol X</p>
                <p>Type: Pending</p>
                <p>2s ago</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContractFlagger {...{ flags, selection, setFlags, setSelection }} />

      <section className="flex basis-[30%] flex-col gap-6">
        <div className="h-full w-full basis-0.5 rounded-xl border border-mist-700 bg-mist-900">
          <h2 className="px-6 py-3 font-bold text-mist-400 uppercase">
            Anotate Current Code
          </h2>
          <div className="space-y-4 border-t border-mist-700 p-6">
            <Field>
              <FieldLabel htmlFor="input-demo-api-key">Category</FieldLabel>
              <Select disabled={!selection}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="input-demo-api-key">Severity</FieldLabel>
              <Select disabled={!selection}>
                <SelectTrigger className="w-[180px]">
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
            </Field>
            <Field>
              <FieldLabel htmlFor="textarea-message">
                Root Cause Analysis
              </FieldLabel>
              <Textarea
                id="textarea-message"
                placeholder="Type your analysis here."
                disabled={!selection}
              />
            </Field>

            <Button
              disabled={!selection}
              onClick={addFlag}
              className="mt-4 w-full"
            >
              Commit Annotation
            </Button>
          </div>
        </div>
        <div className="h-full w-full basis-0.5 rounded-xl border border-mist-700 bg-mist-900">
          <h2 className="px-6 py-3 font-bold text-mist-400 uppercase">
            Anotated codes
          </h2>
          <div className="space-y-4 border-t border-mist-700 p-6">
            {flags.map((_, index) => (
              <div key={index}>Flag {index + 1}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage