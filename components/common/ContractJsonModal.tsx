"use client"

import React, { useState } from "react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism"
import {
  BracketsCurlyIcon,
  CopyIcon,
  CheckIcon,
} from "@phosphor-icons/react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface ContractJsonModalProps {
  data: object
}

const ContractJsonModal = ({ data }: ContractJsonModalProps) => {
  const [copied, setCopied] = useState(false)
  const jsonString = JSON.stringify(data, null, 2)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonString)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          size={"icon-lg"}
          variant={"outline"}
          className="border-mist-700 hover:bg-mist-800"
        >
          <BracketsCurlyIcon size={24} />
        </Button>
      </DialogTrigger>

      <DialogContent className="md:max-w-[50vw]! overflow-hidden border-mist-700 bg-mist-900 p-0 shadow-2xl">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 border-b border-mist-700 px-6 py-4">
          <div className="space-y-1">
            <DialogTitle className="text-sm font-bold tracking-wide text-mist-200 uppercase">
              Trace Payload Source
            </DialogTitle>
            <p className="font-mono text-xs text-mist-500">
              JSON View • Forensics Canvas
            </p>
          </div>
        </DialogHeader>

        <div className="custom-scrollbar max-h-[60vh] overflow-auto bg-black/20 p-2">
          <div className="flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="h-8 gap-2 text-xs text-mist-400 hover:bg-mist-800 hover:text-mist-100"
            >
              {copied ? (
                <>
                  <CheckIcon size={14} className="text-green-500" />
                  Copied
                </>
              ) : (
                <>
                  <CopyIcon size={14} />
                  Copy JSON
                </>
              )}
            </Button>
          </div>
          <SyntaxHighlighter
            language="json"
            style={atomDark}
            customStyle={{
              margin: 0,
              padding: "20px",
              fontSize: "12px",
              lineHeight: "1.5",
              background: "transparent",
            }}
            showLineNumbers={true}
            lineNumberStyle={{
              minWidth: "3em",
              paddingRight: "1em",
              color: "#4b5563",
              userSelect: "none",
              textAlign: "right",
            }}
          >
            {jsonString}
          </SyntaxHighlighter>
        </div>

        <div className="border-t border-mist-700 bg-mist-900/50 px-6 py-3">
          <p className="text-xs text-mist-600 italic">
            Note: This raw data represents the nodes and edges displayed in the
            Forensic Canvas.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ContractJsonModal
