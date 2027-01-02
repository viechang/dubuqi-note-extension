export const settingKeyPushCommand = 'plugin.git-push.push-command'
export const settingKeyPullCommand = 'plugin.git-push.pull-command'
export const settingKeyAutoClose = 'plugin.git-push.auto-close'

/**
 * 跨 shell 默认提交推送命令：主程序 `Terminal.vue` 会把 `code` 按 `\n` 逐行输入终端，
 * 用多行命令替代 `&&` 链，可在 Windows PowerShell 5.1（不支持 `&&`）、PowerShell 7、cmd、bash、zsh、WSL 中原生执行。
 */
export const defaultPushCommand = 'git add .\ngit commit -m update\ngit push'
export const posixPushChainCommand = 'git add . && git commit -m update && git push'
export const defaultPullCommand = 'git pull'

export const codexPushCommand = 'codex exec --sandbox workspace-write "Commit current changes and push the branch."'
export const claudePushCommand = 'claude -p "Commit current changes and push the branch." --allowedTools "Bash,Read" --permission-mode acceptEdits'
export const codexPullCommand = 'codex exec --sandbox workspace-write "Pull remote updates; stop on conflicts."'
export const claudePullCommand = 'claude -p "Pull remote updates; stop on conflicts." --allowedTools "Bash,Read" --permission-mode acceptEdits'

/**
 * 宿主终端 PTY 输入协议：主进程 `server/index.ts` 对以此前缀开头的 input 消息调用
 * `shell.transformCdCommand`（自动处理 PowerShell/cmd 引号、Windows 盘符切换 `cd /d` 与 WSL 路径转换）。
 */
export const CD_COMMAND_PREFIX = '--dubuqi-note-run-command-cd--'

export interface XtermRunPayload {
  start: string
  code: string
  exit?: string
}

export function normalizeCommandLines (command: string): string {
  return command
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .join('\n')
}

/**
 * 构造传给宿主 `xterm.run` 的参数：
 * - `start` 走主进程 CD 前缀协议安全切到当前仓库目录（替代旧版 `pushd "..." && ...` 拼接，兼容 PowerShell/cmd/WSL）；
 * - `code` 为规范化多行命令，由终端逐行执行；
 * - `exit` 仅在用户显式开启 `auto-close` 时传入（默认保留终端以便查看 push/pull 结果与冲突信息）。
 */
export function buildXtermRunPayload (repoPath: unknown, command: unknown, autoClose: unknown): XtermRunPayload | null {
  const pathText = typeof repoPath === 'string' ? repoPath.trim() : ''
  const code = typeof command === 'string' ? normalizeCommandLines(command) : ''
  if (!pathText || !code || pathText.includes('\0')) return null

  const payload: XtermRunPayload = {
    start: CD_COMMAND_PREFIX + pathText,
    code,
  }
  if (autoClose === true) payload.exit = 'exit'
  return payload
}
