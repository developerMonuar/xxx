export interface Project {
  slug: string
  title: string
  description: string
  github?: string
  website?: string
  author: string
  tags: string[]
  featured: boolean
  status: "active" | "archived" | "wip"
  year: number
  coverImage?: string
  content: string
}

export interface Portfolio {
  slug: string
  title: string
  name: string
  description: string
  website?: string
  github?: string
  twitter?: string
  linkedin?: string
  avatar?: string
  tags: string[]
  type: "frontend" | "backend" | "fullstack" | "designer" | "student" | "other"
  featured: boolean
  year: number
  content: string
}

export interface Tool {
  slug: string
  title: string
  description: string
  website?: string
  github?: string
  author: string
  tags: string[]
  featured: boolean
  free: boolean
  year: number
  coverImage?: string
  content: string
}

export interface Library {
  slug: string
  title: string
  description: string
  github?: string
  npm?: string
  author: string
  tags: string[]
  featured: boolean
  year: number
  content: string
}

export type ContentType = "project" | "portfolio" | "tool" | "library"
