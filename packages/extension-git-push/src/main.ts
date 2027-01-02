import { ensureSettingGroup, openExternalUrl, registerPlugin } from './host'
import {
  buildXtermRunPayload,
  claudePullCommand,
  claudePushCommand,
  codexPullCommand,
  codexPushCommand,
  defaultPullCommand,
  defaultPushCommand,
  posixPushChainCommand,
  settingKeyAutoClose,
  settingKeyPullCommand,
  settingKeyPushCommand,
} from './commands'
import { createGitPushI18n } from './i18n'

const extensionId = __EXTENSION_ID__
const pushActionName = extensionId + '.push'
const pullActionName = extensionId + '.pull'

registerPlugin({
  name: extensionId,
  register (ctx) {
    const logger = ctx.utils.getLogger(extensionId)
    const i18n = createGitPushI18n(ctx)
    const { h } = ctx.lib.vue

    const applySchema = () => {
      ctx.setting.changeSchema((schema) => {
        ensureSettingGroup(schema, 'git-push', 'Git Push')

        schema.properties[settingKeyPushCommand] = {
          title: i18n.t('git-push-command'),
          type: 'string',
          defaultValue: defaultPushCommand,
          description: i18n.t('git-command-desc'),
          suggestions: [
            { label: i18n.t('suggestion-default'), value: defaultPushCommand },
            { label: i18n.t('suggestion-posix'), value: posixPushChainCommand },
            { label: i18n.t('suggestion-codex'), value: codexPushCommand },
            { label: i18n.t('suggestion-claude'), value: claudePushCommand },
          ],
          group: 'git-push',
          required: true,
        }

        schema.properties[settingKeyPullCommand] = {
          title: i18n.t('git-pull-command'),
          type: 'string',
          defaultValue: defaultPullCommand,
          description: i18n.t('git-command-desc'),
          suggestions: [
            { label: i18n.t('suggestion-default'), value: defaultPullCommand },
            { label: i18n.t('suggestion-codex'), value: codexPullCommand },
            { label: i18n.t('suggestion-claude'), value: claudePullCommand },
          ],
          group: 'git-push',
          required: true,
        }

        schema.properties[settingKeyAutoClose] = {
          title: i18n.t('auto-close-title'),
          description: i18n.t('auto-close-desc'),
          type: 'boolean',
          format: 'checkbox',
          defaultValue: false,
          group: 'git-push',
        }
      })
    }

    function getCommand (key: string, defaultCommand: string): string {
      const raw = ctx.setting.getSetting(key, defaultCommand)
      return (typeof raw === 'string' ? raw : '').trim() || defaultCommand
    }

    async function runGitCommand (settingKey: string, defaultCommand: string, actionLabel: string): Promise<{ ok: boolean, reason?: string }> {
      if (ctx.args.FLAG_MAS) {
        const ok = await ctx.ui.useModal().confirm({ content: i18n.t('not-support') })
        if (ok) {
          await openExternalUrl('https://github.com/purocean/yn/issues/65#issuecomment-1065799677')
        }
        return { ok: false, reason: 'mas' }
      }

      const repoPath = ctx.store.state.currentRepo?.path
      const command = getCommand(settingKey, defaultCommand)
      const autoClose = ctx.setting.getSetting(settingKeyAutoClose, false)
      const payload = buildXtermRunPayload(repoPath, command, autoClose)

      if (!payload) {
        const reason = !repoPath || !String(repoPath).trim() ? 'no-repo' : 'empty-command'
        ctx.ui.useToast().show('warning', i18n.t(reason), 4000)
        logger.warn('git command not executed', { reason, action: actionLabel })
        return { ok: false, reason }
      }

      try {
        const runInXterm = ctx.action.getActionHandler('xterm.run')
        runInXterm(payload)
        logger.info('dispatched git command to terminal', { action: actionLabel })
        return { ok: true }
      } catch (error) {
        logger.warn('failed to dispatch xterm.run', error)
        ctx.ui.useToast().show('warning', i18n.t('terminal-unavailable'), 4000)
        return { ok: false, reason: 'terminal-unavailable' }
      }
    }

    const gitPush = () => runGitCommand(settingKeyPushCommand, defaultPushCommand, 'push')
    const gitPull = () => runGitCommand(settingKeyPullCommand, defaultPullCommand, 'pull')

    const applyActions = () => {
      ctx.action.registerAction({
        name: pushActionName,
        description: i18n.t('git-push'),
        forUser: true,
        handler: gitPush,
      })

      ctx.action.registerAction({
        name: pullActionName,
        description: i18n.t('git-pull'),
        forUser: true,
        handler: gitPull,
      })
    }

    applySchema()
    applyActions()

    ctx.statusBar.tapMenus((menus) => {
      // 外层是宿主 StatusBarMenu 的原生 <button>，内层用 span[role=button] 避免 button 嵌套 button 的非法 HTML 结构
      const makeBtn = (label: string, cls: string, onRun: () => void, children: Parameters<typeof h>[2]) =>
        h('span', {
          role: 'button',
          tabindex: -1,
          class: 'gp-menu-btn ' + cls,
          'aria-label': label,
          onClick: (event: MouseEvent) => {
            event.stopPropagation()
            onRun()
          },
          onKeydown: (event: KeyboardEvent) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              event.stopPropagation()
              onRun()
            }
          },
        }, children)

      menus[extensionId] = {
        id: extensionId,
        position: 'left',
        order: 120,
        tips: i18n.t('git-push') + ' / ' + i18n.t('git-pull'),
        title: h('div', { class: 'extension-git-push-menu' }, [
          makeBtn(i18n.t('git-push'), 'gp-btn-push', () => { void gitPush() }, [
            h('span', { class: 'gp-label' }, 'Git'),
            h(ctx.components.SvgIcon, { name: 'arrow-left-solid', class: 'gp-arrow-up' }),
          ]),
          makeBtn(i18n.t('git-pull'), 'gp-btn-pull', () => { void gitPull() }, [
            h(ctx.components.SvgIcon, { name: 'arrow-left-solid', class: 'gp-arrow-down' }),
          ]),
        ]),
      }
    })

    ctx.theme.addStyles(`
      .custom-title[data-id="${extensionId}"]:hover {
        background: unset;
      }

      .extension-git-push-menu {
        display: flex;
        align-items: center;
      }

      .extension-git-push-menu .gp-menu-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        padding: 0 4px;
        border: 0;
        background: transparent;
        color: inherit;
        cursor: pointer;
        border-radius: var(--m-radius-item, 4px);
      }

      .extension-git-push-menu .gp-menu-btn:hover {
        background: var(--g-surface-hover);
      }

      .extension-git-push-menu .gp-label {
        padding-left: 2px;
      }

      .extension-git-push-menu .gp-arrow-up,
      .extension-git-push-menu .gp-arrow-down {
        width: 12px;
        height: 12px;
        margin: 0 2px;
      }

      .extension-git-push-menu .gp-arrow-up {
        transform: rotate(90deg);
      }

      .extension-git-push-menu .gp-arrow-down {
        transform: rotate(-90deg);
      }
    `)

    ctx.registerHook('I18N_CHANGE_LANGUAGE', () => {
      applySchema()
      applyActions()
      ctx.statusBar.refreshMenu()
    })
  },
})
