"use client"

import { useState } from "react"
import { FilterBar } from "@/components/filter-bar"
import { PortfolioCard } from "@/components/portfolio-card"
import type { Portfolio } from "@/types"

export function PortfoliosClient({
  portfolios,
  allTags,
}: {
  portfolios: Portfolio[]
  allTags: string[]
}) {
  const [filtered, setFiltered] = useState<Portfolio[]>(portfolios)

  function handleFilter(query: string, selectedTags: string[]) {
    let result = portfolios
    if (query) {
      const q = query.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)
      )
    }
    if (selectedTags.length > 0) {
      result = result.filter((p) =>
        selectedTags.some((t) => p.tags.includes(t))
      )
    }
    setFiltered(result)
  }

  return (
    <div className="grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr]">
      <aside className="pr-2 md:sticky md:top-20 md:h-[calc(100vh-6rem)] md:overflow-y-auto">
        <FilterBar
          allTags={allTags}
          totalCount={portfolios.length}
          filteredCount={filtered.length}
          onFilter={handleFilter}
        />
      </aside>
      <main>
        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((portfolio) => (
              <PortfolioCard key={portfolio.slug} portfolio={portfolio} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">
              No portfolios found matching your criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
