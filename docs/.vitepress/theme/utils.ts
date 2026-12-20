export interface Accent {
  color: string
  soft: string
  ink: string
}

const accents: Record<string, Accent> = {
  coral: { color: '#d95f3b', soft: '#fbe6da', ink: '#914026' },
  green: { color: '#2b7a64', soft: '#dcefe6', ink: '#1a5949' },
  gold: { color: '#c7922f', soft: '#f9edcf', ink: '#7a5512' },
  blue: { color: '#467f9a', soft: '#dfeef4', ink: '#28566c' },
  ink: { color: '#293c36', soft: '#e4e8e3', ink: '#172822' }
}

export function accentOf(name: string): Accent {
  return accents[name] || accents.coral
}

export function accentStyle(name: string): Record<string, string> {
  const accent = accentOf(name)
  return {
    '--note-accent': accent.color,
    '--note-soft': accent.soft,
    '--note-ink': accent.ink
  }
}

export function formatDate(date: string): string {
  const parts = String(date).slice(0, 10).split('-')
  return parts.length === 3 ? `${parts[0]}.${parts[1]}.${parts[2]}` : String(date)
}

export function formatChineseDate(date: string): string {
  const [year, month, day] = String(date).slice(0, 10).split('-')
  if (!day) return String(date)
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`
}
