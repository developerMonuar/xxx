"use client"

import { useState, useMemo } from "react"
import { Search, X } from "lucide-react"
import { Tag } from "@/components/tag"
import { cn } from "@/lib/utils"

interface FilterBarProps {
  allTags: string[]
  totalCount: number
  filteredCount: number
  onFilter: (query: string, selectedTags: string[]) => void
  initialTag?: string
}

export function FilterBar({
  allTags,
  totalCount,
  filteredCount,
  onFilter,
  initialTag,
}: FilterBarProps) {
  const [query, setQuery] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>(
    initialTag ? [initialTag] : []
  )

  function toggleTag(tag: string) {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag]
    setSelectedTags(next)
    onFilter(query, next)
  }

  function handleQuery(q: string) {
    setQuery(q)
    onFilter(q, selectedTags)
  }

  function clearAll() {
    setQuery("")
    setSelectedTags([])
    onFilter("", [])
  }

  const hasFilters = query.length > 0 || selectedTags.length > 0

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleQuery(e.target.value)}
          placeholder="Search..."
          className="w-full rounded-lg border border-border bg-background py-2.5 pr-4 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-2 focus:ring-primary/20 focus:outline-none"
        />
        {query && (
          <button
            onClick={() => handleQuery("")}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {allTags.slice(0, 24).map((tag) => (
            <Tag
              key={tag}
              label={tag}
              active={selectedTags.includes(tag)}
              onClick={() => toggleTag(tag)}
            />
          ))}
        </div>
      )}

      {/* Results + clear */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing{" "}
          <span className="font-medium text-foreground">{filteredCount}</span>{" "}
          of {totalCount} results
        </span>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="transition-colors hover:text-foreground"
          >
            Clear filters ×
          </button>
        )}
      </div>
    </div>
  )
}
