import Navbar from "@/components/ui/navbar"
import React from "react"

const DashboardLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <div className="flex h-screen flex-col">
      <Navbar />
      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  )
}

export default DashboardLayout
