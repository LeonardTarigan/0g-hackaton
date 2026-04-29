"use client"

import { Flag, LineSelection } from "@/app/dashboard/page"
import { Dispatch, SetStateAction, useRef } from "react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism"

const MOCK_CODE = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract VictimContract {
    mapping(address => uint256) public balances;

    function withdraw(uint256 _amount) public {
        require(balances[msg.sender] >= _amount);
        
        (bool success, ) = msg.sender.call{value: _amount}("");
        require(success);
        
        balances[msg.sender] -= _amount;
    }

    receive() external payable {}
}`

export default function ContractFlagger({
  flags,
  selection,
  setSelection
}: {
  flags: Flag[]
  selection: LineSelection | null
  setFlags: Dispatch<SetStateAction<Flag[]>>
  setSelection: Dispatch<SetStateAction<LineSelection | null>>
}) {
  const codeRef = useRef<HTMLDivElement>(null)

  const handleMouseUp = () => {
    const selection = window.getSelection()
    if (!selection || selection.isCollapsed) return

    const range = selection.getRangeAt(0)

    const startNode = range.startContainer.parentElement?.closest("[data-line]")
    const endNode = range.endContainer.parentElement?.closest("[data-line]")

    const startLineRaw = startNode?.getAttribute("data-line")
    const endLineRaw = endNode?.getAttribute("data-line")

    if (startLineRaw && endLineRaw) {
      const start = parseInt(startLineRaw)
      const end = parseInt(endLineRaw)
      setSelection({
        start: Math.min(start, end),
        end: Math.max(start, end),
      })
    }
  }

  const getLineStyle = (lineNumber: number) => {
    const isFlagged = flags.some(
      (f) => lineNumber >= f.startLine && lineNumber <= f.endLine
    )
    const isSelected =
      selection && lineNumber >= selection.start && lineNumber <= selection.end

    if (isFlagged) return "bg-red-900/40 border-l-4 border-red-500"
    if (isSelected) return "bg-blue-900/30 border-l-4 border-blue-500"
    return "border-l-4 border-transparent hover:bg-white/5"
  }

  return (
    <div className="basis-[50%] overflow-hidden rounded-xl border border-mist-700 bg-mist-900">
      <div className="flex items-center justify-between border-b border-mist-700 px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
          <span className="">contract.sol</span>
        </div>
      </div>

      <div ref={codeRef} onMouseUp={handleMouseUp} className="group relative">
        <SyntaxHighlighter
          language="solidity"
          style={atomDark}
          showLineNumbers={true}
          // Customizing the line numbers
          lineNumberStyle={{
            minWidth: "3em",
            paddingRight: "1em",
            color: "#4b5563",
            userSelect: "none",
          }}
          // This is the "magic" part: it wraps every line in a div
          wrapLines={true}
          // This function injects our dynamic Tailwind classes and the data-line ID
          lineProps={(lineNumber) => ({
            style: { display: "block" },
            className: getLineStyle(lineNumber),
            "data-line": lineNumber,
          })}
          customStyle={{
            margin: 0,
            padding: "1.5rem 0",
            background: "transparent",
            fontSize: "13px",
            lineHeight: "1.6",
          }}
        >
          {MOCK_CODE}
        </SyntaxHighlighter>
      </div>
    </div>
  )
}
