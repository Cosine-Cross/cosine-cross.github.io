import fs from 'node:fs'
import path from 'node:path'

export interface LibraryFile {
  file: string
  title: string
  description: string
  type: string
  ext: string
  category: string
  version: string
  tags: string[]
  tone: string
  featured: boolean
  preview: boolean
  url: string
  bytes: number
  size: string
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) {
    const kb = bytes / 1024
    return `${kb >= 100 ? Math.round(kb) : kb.toFixed(1)} KB`
  }
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export default {
  async load(): Promise<LibraryFile[]> {
    const manifestPath = path.resolve(process.cwd(), 'docs/_data/files.json')
    const publicDir = path.resolve(process.cwd(), 'docs/public/files')
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as Omit<
      LibraryFile,
      'url' | 'bytes' | 'size' | 'preview'
    >[]

    return manifest.map((entry) => {
      const bytes = fs.statSync(path.join(publicDir, entry.file)).size
      return {
        ...entry,
        preview: Boolean((entry as Partial<LibraryFile>).preview),
        bytes,
        size: formatBytes(bytes),
        url: `/files/${entry.file}`
      }
    })
  }
}
