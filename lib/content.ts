import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type { Project, Portfolio, Tool, Library } from "@/types"

const contentDir = path.join(process.cwd(), "content")

function getSlug(filename: string) {
  return filename.replace(/\.mdx?$/, "")
}

function readDir(folder: string): string[] {
  const dir = path.join(contentDir, folder)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
}

export function getProjects(): Project[] {
  const files = readDir("projects")
  return files
    .map((file) => {
      const raw = fs.readFileSync(
        path.join(contentDir, "projects", file),
        "utf-8"
      )
      const { data, content } = matter(raw)
      return {
        slug: getSlug(file),
        title: data.title ?? "",
        description: data.description ?? "",
        github: data.github,
        website: data.website,
        author: data.author ?? "",
        tags: data.tags ?? [],
        featured: data.featured ?? false,
        status: data.status ?? "active",
        year: data.year ?? new Date().getFullYear(),
        coverImage: data.coverImage,
        content,
      } as Project
    })
    .sort((a, b) => b.year - a.year)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug)
}

export function getPortfolios(): Portfolio[] {
  const files = readDir("portfolios")
  return files
    .map((file) => {
      const raw = fs.readFileSync(
        path.join(contentDir, "portfolios", file),
        "utf-8"
      )
      const { data, content } = matter(raw)
      return {
        slug: getSlug(file),
        title: data.title ?? "",
        name: data.name ?? data.title ?? "",
        description: data.description ?? "",
        website: data.website,
        github: data.github,
        twitter: data.twitter,
        linkedin: data.linkedin,
        avatar: data.avatar,
        tags: data.tags ?? [],
        type: data.type ?? "fullstack",
        featured: data.featured ?? false,
        year: data.year ?? new Date().getFullYear(),
        content,
      } as Portfolio
    })
    .sort((a, b) => b.year - a.year)
}

export function getPortfolioBySlug(slug: string): Portfolio | undefined {
  return getPortfolios().find((p) => p.slug === slug)
}

export function getTools(): Tool[] {
  const files = readDir("tools")
  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(contentDir, "tools", file), "utf-8")
      const { data, content } = matter(raw)
      return {
        slug: getSlug(file),
        title: data.title ?? "",
        description: data.description ?? "",
        website: data.website,
        github: data.github,
        author: data.author ?? "",
        tags: data.tags ?? [],
        featured: data.featured ?? false,
        free: data.free ?? true,
        year: data.year ?? new Date().getFullYear(),
        coverImage: data.coverImage,
        content,
      } as Tool
    })
    .sort((a, b) => b.year - a.year)
}

export function getToolBySlug(slug: string): Tool | undefined {
  return getTools().find((t) => t.slug === slug)
}

export function getLibraries(): Library[] {
  const files = readDir("libraries")
  return files
    .map((file) => {
      const raw = fs.readFileSync(
        path.join(contentDir, "libraries", file),
        "utf-8"
      )
      const { data, content } = matter(raw)
      return {
        slug: getSlug(file),
        title: data.title ?? "",
        description: data.description ?? "",
        github: data.github,
        npm: data.npm,
        author: data.author ?? "",
        tags: data.tags ?? [],
        featured: data.featured ?? false,
        year: data.year ?? new Date().getFullYear(),
        content,
      } as Library
    })
    .sort((a, b) => b.year - a.year)
}

export function getLibraryBySlug(slug: string): Library | undefined {
  return getLibraries().find((l) => l.slug === slug)
}

export function getAllTags(): string[] {
  const projects = getProjects().flatMap((p) => p.tags)
  const portfolios = getPortfolios().flatMap((p) => p.tags)
  const tools = getTools().flatMap((t) => t.tags)
  const libraries = getLibraries().flatMap((l) => l.tags)
  const all = [...projects, ...portfolios, ...tools, ...libraries]
  const counts: Record<string, number> = {}
  all.forEach((tag) => {
    counts[tag] = (counts[tag] ?? 0) + 1
  })
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
}

export function getSiteStats() {
  return {
    projects: getProjects().length,
    portfolios: getPortfolios().length,
    tools: getTools().length,
    libraries: getLibraries().length,
  }
}

export function getRelatedItems<T extends { slug: string; tags: string[] }>(
  currentItem: T,
  allItems: T[],
  limit: number = 3
): T[] {
  return allItems
    .filter((item) => item.slug !== currentItem.slug)
    .map((item) => {
      const sharedTags = item.tags.filter((tag) =>
        currentItem.tags.includes(tag)
      )
      return { item, score: sharedTags.length }
    })
    .filter((data) => data.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((data) => data.item)
}
