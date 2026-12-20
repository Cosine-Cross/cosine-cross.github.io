// 一键发布余弦笔记：构建静态站点，并把构建结果推送到 gh-pages 分支。
// 用法：pnpm deploy（或 node scripts/deploy.mjs）
// 前提：已通过 gh auth login 登录，且对目标仓库有推送权限。
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'docs', '.vitepress', 'dist')
const stage = path.join(root, '.deploy-gh-pages')
const remote = process.env.DEPLOY_REMOTE || 'https://github.com/Cosine-Cross/cosine-cross.github.io.git'
const owner = process.env.DEPLOY_GIT_NAME || 'Cosine-Cross'
const email = process.env.DEPLOY_GIT_EMAIL || '371295293+Cosine-Cross@users.noreply.github.com'

const env = { ...process.env, GIT_TERMINAL_PROMPT: '0' }
const localGit = path.join(root, '.tools', 'git', 'cmd', 'git.exe')
const localGh = path.join(root, '.tools', 'gh', 'bin', 'gh.exe')
const localGhConfig = path.join(root, '.tools', 'gh-config')
const git = fs.existsSync(localGit) ? localGit : 'git'

// 本机便携工具（不存在时自然回退到系统 PATH 中的 git / gh）。
if (fs.existsSync(localGh)) env.PATH = `${path.dirname(localGh)}${path.delimiter}${env.PATH || ''}`
if (fs.existsSync(localGit)) env.PATH = `${path.dirname(localGit)}${path.delimiter}${env.PATH || ''}`
if (fs.existsSync(localGhConfig)) env.GH_CONFIG_DIR = localGhConfig

function run(command, args, cwd = root) {
  const result = spawnSync(command, args, { cwd, env, stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error(`命令失败（退出码 ${result.status}）：${path.basename(command)} ${args.join(' ')}`)
}

function ensureSafeStage() {
  // 只清理项目根目录下这个专用的生成目录，绝不触碰源文件。
  if (path.dirname(stage) !== root || path.basename(stage) !== '.deploy-gh-pages') {
    throw new Error(`拒绝清理非预期路径：${stage}`)
  }
  fs.rmSync(stage, { recursive: true, force: true })
  fs.mkdirSync(stage, { recursive: true })
}

console.log('\n[1/3] 构建静态站点…')
run(process.execPath, [path.join(root, 'node_modules', 'vitepress', 'bin', 'vitepress.js'), 'build', 'docs'])
if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('构建完成但未找到 index.html，已停止发布。')

console.log('\n[2/3] 准备 gh-pages 发布目录…')
ensureSafeStage()
fs.cpSync(dist, stage, { recursive: true })
// 让 GitHub Pages 原样提供静态文件，不经过 Jekyll 处理。
fs.writeFileSync(path.join(stage, '.nojekyll'), '')

console.log('\n[3/3] 提交并更新 GitHub Pages 分支…')
run(git, ['init', '-b', 'gh-pages'], stage)
run(git, ['config', 'user.name', owner], stage)
run(git, ['config', 'user.email', email], stage)

// 只为本次生成的仓库配置 gh 凭证助手，不修改用户的全局 Git 配置。
const ghCommand = fs.existsSync(localGh) ? localGh : 'gh'
const ghAvailable = spawnSync(ghCommand, ['--version'], { cwd: root, env, stdio: 'ignore' }).status === 0
if (ghAvailable) {
  run(git, ['config', '--local', 'credential.https://github.com.helper', ''], stage)
  run(git, ['config', '--local', '--add', 'credential.https://github.com.helper', '!gh auth git-credential'], stage)
}
run(git, ['add', '-A'], stage)
const stamp = new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC'
run(git, ['commit', '-m', `Deploy cosine notes · ${stamp}`], stage)
run(git, ['remote', 'add', 'origin', remote], stage)
run(git, ['push', '--force', 'origin', 'gh-pages'], stage)

const pagesHash = crypto.createHash('sha256').update(fs.readFileSync(path.join(dist, 'index.html'))).digest('hex').slice(0, 12)
console.log(`\n发布完成。站点：https://cosine-cross.github.io/`)
console.log(`本次首页指纹：${pagesHash}`)
console.log('GitHub Pages 通常会在 1–3 分钟内完成更新。\n')
