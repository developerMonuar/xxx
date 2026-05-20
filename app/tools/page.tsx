import { getTools, getAllTags } from "@/lib/content"
import { ToolsClient } from "./tools-client"
import { SectionHeader } from "@/components/section-header"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Browse free tools and utilities built by Bangladeshi developers.",
}

export default function ToolsPage() {
  const tools = getTools()
  const allTags = getAllTags()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeader
        title="Developer Tools"
        subtitle="Free utilities, generators, and APIs to make your life easier."
        className="mb-8"
      />
      <ToolsClient tools={tools} allTags={allTags} />
    </div>
  )
}
