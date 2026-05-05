"use client"

import { Flag } from "@/app/dashboard/page"
import { Badge } from "../ui/badge"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism"

interface AnnotationCardProps {
  flag: Flag
  sourceCode: string
}

export const AnnotationCard = ({ flag, sourceCode }: AnnotationCardProps) => {
  // Extract the specific lines from the source code
  const lines = sourceCode.split("\n")
  const codeSnippet = lines.slice(flag.startLine - 1, flag.endLine).join("\n")

  return (
    <div className="transition-hover flex flex-col gap-3 rounded-lg border border-mist-700 bg-mist-800/50 p-4 hover:border-mist-500">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Badge className="border-red-500/20 bg-red-500/10 text-xs text-red-400 uppercase">
            {flag.severity}
          </Badge>
          <Badge
            variant="outline"
            className="border-mist-600 text-xs text-mist-400 uppercase"
          >
            Line{" "}
            {flag.startLine === flag.endLine
              ? flag.startLine
              : `${flag.startLine}-${flag.endLine}`}
          </Badge>
        </div>
        <span className="font-mono text-xs text-mist-500">{flag.category}</span>
      </div>

      <div className="max-w-full overflow-x-auto rounded-md font-mono text-xs leading-relaxed whitespace-pre text-mist-300">
        <SyntaxHighlighter
          language="solidity"
          style={atomDark}
          showLineNumbers={true}
          startingLineNumber={flag.startLine}
          lineNumberStyle={{
            minWidth: "3em",
            paddingRight: "1em",
            color: "#4b5563",
            userSelect: "none",
          }}
          wrapLines={true}
        >
          {codeSnippet}
        </SyntaxHighlighter>
      </div>

      {flag.rootCause && (
        <div className="text-xs text-mist-400 italic">
          <span className="font-semibold text-mist-200">Note: </span>
          {flag.rootCause}
        </div>
      )}
    </div>
  )
}
