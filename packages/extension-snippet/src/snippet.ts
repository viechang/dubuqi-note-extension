import type { HostCtx } from './host'
import {
  buildCompletionItems,
  getSnippetStorageKeys,
  parseSnippetsJson,
  sanitizeSnippets,
  type SnippetItem,
} from './snippet-core'

export type { SnippetItem } from './snippet-core'

export interface SnippetStorageAdapter {
  hasUserFile: (name: string) => Promise<boolean>
  readUserFileText: (name: string) => Promise<string>
  writeUserFileText: (name: string, content: string) => Promise<void>
  getLocal: <T>(key: string, fallback: T) => T
  setLocal: (key: string, value: unknown) => boolean
  removeLocal: (key: string) => boolean
}

export interface SnippetManagerOptions {
  adapter?: SnippetStorageAdapter
  onLoadWarning?: (message: string, cause?: unknown) => void
  onSaveResult?: (ok: boolean, cause?: unknown) => void
}

export function createHostStorageAdapter (ctx: HostCtx): SnippetStorageAdapter {
  return {
    hasUserFile: name => ctx.api.existsUserFile(name),
    readUserFileText: async (name) => {
      const res = await ctx.api.readUserFile(name)
      if (!res.ok) throw new Error(`Failed to read ${name}: HTTP ${res.status}`)
      return res.text()
    },
    writeUserFileText: async (name, content) => {
      const result = await ctx.api.writeUserFile(name, content)
      if (result && typeof result === 'object' && 'status' in result && result.status !== 'ok') {
        throw new Error(result.message || `Failed to write ${name}`)
      }
    },
    getLocal: (key, fallback) => ctx.utils.storage.get(key, fallback),
    setLocal: (key, value) => ctx.utils.storage.set(key, value),
    removeLocal: key => ctx.utils.storage.remove(key),
  }
}

/**
 * 文本片段管理器（单例或测试实例）：
 * - 初始化用 `existsUserFile` 探测用户文件，避免旧版靠捕获 ENOENT 异常判断且产生服务端错误日志；
 * - 先 `readyPromise` 后写入，消除「初始异步读取覆盖用户刚输入的新片段」竞态；
 * - 写入经串行队列合并为最新快照（last-write-wins），写失败向上返回 `false` 并触发回调，绝不静默丢数据；
 * - 从 localStorage 迁移到用户文件时，只有文件写成功后才删除旧 localStorage 键。
 */
export class SnippetManager {
  private static instance: SnippetManager | null = null

  private snippets: SnippetItem[] = []
  private readonly keys: { legacyLocalKey: string, userFile: string, backupLocalKey: string }
  private readonly adapter: SnippetStorageAdapter
  private readonly readyPromise: Promise<void>
  private writeTail: Promise<unknown> = Promise.resolve()
  private readonly options: SnippetManagerOptions

  constructor (
    private readonly ctx: HostCtx,
    extensionId: string = __EXTENSION_ID__,
    options: SnippetManagerOptions = {},
  ) {
    this.keys = getSnippetStorageKeys(extensionId)
    this.adapter = options.adapter || createHostStorageAdapter(ctx)
    this.options = options
    this.readyPromise = this.initialize().catch((error) => {
      this.ctx.utils.getLogger(extensionId).warn('snippet initial load failed, fallback to local copy', error)
      this.snippets = sanitizeSnippets(this.adapter.getLocal(this.keys.backupLocalKey, []))
      this.options.onLoadWarning?.('initial-load-failed', error)
    })
  }

  static getInstance (ctx: HostCtx, extensionId: string = __EXTENSION_ID__, options?: SnippetManagerOptions): SnippetManager {
    if (!SnippetManager.instance) {
      SnippetManager.instance = new SnippetManager(ctx, extensionId, options)
    }
    return SnippetManager.instance
  }

  static resetInstanceForTests (): void {
    SnippetManager.instance = null
  }

  whenReady (): Promise<void> {
    return this.readyPromise
  }

  private async initialize (): Promise<void> {
    const logger = this.ctx.utils.getLogger(__EXTENSION_ID__)
    let fileExists = false
    let loadedFromFile = false

    try {
      fileExists = await this.adapter.hasUserFile(this.keys.userFile)
      if (fileExists) {
        try {
          const text = await this.adapter.readUserFileText(this.keys.userFile)
          this.snippets = parseSnippetsJson(text)
          loadedFromFile = true
        } catch (error) {
          logger.warn('failed to read snippet user file, keep local data without overwriting file', error)
          this.options.onLoadWarning?.('file-read-failed', error)
        }
      }
    } catch (error) {
      logger.warn('failed to probe snippet user file existence', error)
      this.options.onLoadWarning?.('exists-check-failed', error)
    }

    if (!loadedFromFile) {
      const legacy = sanitizeSnippets(this.adapter.getLocal(this.keys.legacyLocalKey, []))
      const backup = sanitizeSnippets(this.adapter.getLocal(this.keys.backupLocalKey, []))
      this.snippets = legacy.length || !backup.length ? legacy : backup

      // 仅当磁盘文件不存在时才执行首次迁移写入；若文件存在但本次读取失败，绝不覆盖原文件。
      if (!fileExists) {
        try {
          await this.adapter.writeUserFileText(this.keys.userFile, JSON.stringify(this.snippets))
          if (legacy.length) this.adapter.removeLocal(this.keys.legacyLocalKey)
          this.adapter.setLocal(this.keys.backupLocalKey, this.snippets)
        } catch (error) {
          logger.warn('failed to write migrated snippet file, keeping localStorage data', error)
          this.options.onLoadWarning?.('migration-write-failed', error)
        }
      }
    }
  }

  getSnippets (): SnippetItem[] {
    return this.snippets.map(s => ({ ...s }))
  }

  async update (next: SnippetItem[]): Promise<boolean> {
    await this.readyPromise
    this.snippets = sanitizeSnippets(next)

    const runTask = async (): Promise<boolean> => {
      // 执行时取最新快照合并中间连续写入，避免快速连击乱序覆盖。
      const snapshot = this.snippets.map(s => ({ ...s }))
      const serialized = JSON.stringify(snapshot)
      try {
        await this.adapter.writeUserFileText(this.keys.userFile, serialized)
        this.adapter.setLocal(this.keys.backupLocalKey, snapshot)
        this.options.onSaveResult?.(true)
        return true
      } catch (error) {
        this.ctx.utils.getLogger(__EXTENSION_ID__).warn('failed to write snippets to user file', error)
        // 文件写入失败时至少保留本地备份，并明确把失败反馈给调用方（M-10：写失败不可静默）。
        const backedUp = this.adapter.setLocal(this.keys.legacyLocalKey, snapshot)
        if (!backedUp) this.ctx.utils.getLogger(__EXTENSION_ID__).error('local backup write also failed')
        this.options.onSaveResult?.(false, error)
        return false
      }
    }

    const task = this.writeTail.then(runTask, runTask)
    this.writeTail = task.catch(() => undefined)
    return task
  }

  /** 注册补全 tapper（只注册一次），回调在触发补全的当下读取最新片段列表。 */
  load (): void {
    this.ctx.editor.tapSimpleCompletionItems((items) => {
      items.push(...buildCompletionItems(this.snippets))
    })
  }
}
