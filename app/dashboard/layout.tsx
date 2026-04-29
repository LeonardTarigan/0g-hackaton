import Navbar from "@/components/ui/navbar"
import React from "react"

const DashboardLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <div>
      <Navbar />
      <main className="p-6">{children}</main>
    </div>
  )
}

export default DashboardLayout
