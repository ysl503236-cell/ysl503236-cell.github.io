export interface NavItem {
  label: string
  path: string
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  link?: string
  repo?: string
  coverImage?: string
}

export interface Skill {
  name: string
  level: number
  category: string
}

export interface SocialLink {
  platform: string
  url: string
  icon?: string
}

export interface ContactForm {
  name: string
  email: string
  message: string
}
