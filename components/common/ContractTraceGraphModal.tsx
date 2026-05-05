"use client"

import { useMemo } from "react"
// 1. Updated imports for the latest version
import {
    Background,
    BackgroundVariant,
    Controls,
    MarkerType,
    MiniMap,
    Panel,
    ReactFlow,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    ArrowsOutIcon,
    GraphIcon
} from "@phosphor-icons/react"

const initialNodes = [
  {
    id: "1",
    position: { x: 50, y: 100 },
    data: { label: "Attacker (0x123...)" },
    style: {
      background: "#1e293b",
      color: "#f8fafc",
      border: "1px solid #475569",
      borderRadius: "8px",
      padding: "10px",
      fontSize: "12px",
    },
  },
  {
    id: "2",
    position: { x: 300, y: 50 },
    data: { label: "Flashloan Provider" },
    style: {
      background: "#1e293b",
      color: "#f8fafc",
      border: "1px solid #475569",
      borderRadius: "8px",
      padding: "10px",
      fontSize: "12px",
    },
  },
  {
    id: "3",
    position: { x: 300, y: 200 },
    data: { label: "Victim Contract (0xABC...)" },
    style: {
      background: "#450a0a",
      color: "#fecaca",
      border: "1px solid #991b1b",
      borderRadius: "8px",
      padding: "10px",
      fontSize: "12px",
    },
  },
  {
    id: "4",
    position: { x: 550, y: 250 },
    data: { label: "Tornado Cash" },
    style: {
      background: "#064e3b",
      color: "#a7f3d0",
      border: "1px solid #059669",
      borderRadius: "8px",
      padding: "10px",
      fontSize: "12px",
    },
  },
]

const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    label: "Initiate Exploit",
    animated: true,
    style: { stroke: "#10b981" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#10b981" },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    label: "Callback",
    style: { stroke: "#64748b" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#64748b" },
  },
  {
    id: "e3-4",
    source: "3",
    target: "4",
    label: "Drain Funds",
    animated: true,
    style: { stroke: "#ef4444" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#ef4444" },
  },
]

const ContractTraceGraphModal = () => {
  const nodes = useMemo(() => initialNodes, [])
  const edges = useMemo(() => initialEdges, [])

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size={"icon-lg"} variant={"outline"}>
          <GraphIcon size={24} />
        </Button>
      </DialogTrigger>

      <DialogContent className="flex h-[90vh] w-full max-w-[85vw]! flex-col overflow-hidden border-mist-700 bg-mist-900 p-0 shadow-2xl">
        <DialogHeader className="flex shrink-0 flex-row items-center justify-between space-y-0 border-b border-mist-700 px-6 py-4">
          <div className="space-y-1">
            <DialogTitle className="flex items-center gap-2 text-sm font-bold tracking-widest text-mist-200 uppercase">
              <ArrowsOutIcon size={18} className="text-mist-400" />
              Forensic Canvas • Active Analysis
            </DialogTitle>
            <p className="font-mono text-xs text-mist-500">
              Visualizing Transaction Path 0xaf23...881a
            </p>
          </div>

          <div className="flex gap-2 pr-8">
            <div className="flex items-center gap-1.5 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400 uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
              High Confidence Exploit
            </div>
          </div>
        </DialogHeader>

        <div className="relative w-full flex-1 bg-[#080808]">
          <ReactFlow
            defaultNodes={nodes}
            defaultEdges={edges}
            fitView
            // Latest version handles themes well via colorMode, but we'll keep custom styles for the "Cyber" look
            colorMode="dark"
          >
            <Background
              color="#1e293b"
              variant={BackgroundVariant.Lines}
              gap={25}
              size={1}
            />
            <Controls className="!border-mist-700 !bg-mist-800 !fill-mist-200" />
            <MiniMap
              className="!border-mist-700 !bg-mist-900"
              maskColor="rgba(0, 0, 0, 0.4)"
              nodeColor={(node) => (node.id === "3" ? "#991b1b" : "#334155")}
            />

            {/* Using the new Panel component for the legend */}
            <Panel
              position="bottom-right"
              className="m-4 flex flex-col gap-2 rounded-lg border border-mist-700 bg-mist-900/90 p-3 shadow-xl backdrop-blur-md"
            >
              <span className="text-xs font-bold tracking-tighter text-mist-400 uppercase">
                Legend
              </span>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <span className="text-xs text-mist-300">
                  Exploited Target
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-mist-300">Fund Flow</span>
              </div>
            </Panel>
          </ReactFlow>
        </div>

        <div className="flex shrink-0 items-center justify-between border-t border-mist-700 bg-mist-900/50 px-6 py-3">
          <div className="flex items-center gap-4">
            <p className="text-xs text-mist-500">
              Click and drag nodes to reorganize the trace. Use mouse wheel to
              zoom.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ContractTraceGraphModal
