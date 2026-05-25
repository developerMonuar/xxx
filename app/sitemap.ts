import { MetadataRoute } from "next"
import { getProjects, getPortfolios, getTools, getLibraries } from "@/lib/content"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://browse.pro.bd"

  const projects = getProjects().map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const portfolios = getPortfolios().map((p) => ({
    url: `${baseUrl}/portfolios/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const tools = getTools().map((t) => ({
    url: `${baseUrl}/tools/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const libraries = getLibraries().map((l) => ({
    url: `${baseUrl}/libraries/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const routes = [
    "",
    "/projects",
    "/portfolios",
    "/tools",
    "/libraries",
    "/submit",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.9,
  }))

  return [...routes, ...projects, ...portfolios, ...tools, ...libraries]
}
