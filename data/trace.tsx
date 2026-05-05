export const MOCK_TRACE = {
  traceId: "0xaf23...881a",
  nodes: [
    { id: "n1", label: "Attacker", type: "EOA", address: "0x123..." },
    {
      id: "n2",
      label: "Flashloan Provider",
      type: "Contract",
      address: "0x456...",
    },
    { id: "n3", label: "Victim Contract", type: "Vault", address: "0xabc..." },
  ],
  edges: [
    { from: "n1", to: "n2", action: "requestFlashloan", value: "10000 ETH" },
    { from: "n2", to: "n3", action: "exploitCallback", status: "reverted" },
  ],
  metadata: {
    blockNumber: 18239401,
    confidence: 0.98,
    vulnerability: "Reentrancy",
  },
}