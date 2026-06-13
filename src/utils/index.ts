export const cn = (...classes: (string | undefined | false | null)[]): string => {
  return classes.filter(Boolean).join(' ')
}

export const formatDate = (date: Date | string): string => {
  return new Date(date).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const scrollToSection = (id: string): void => {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth' })
}
