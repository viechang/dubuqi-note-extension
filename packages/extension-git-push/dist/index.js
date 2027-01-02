(function(){function e(){return globalThis.__YN_BRIDGE__}async function t(t){let n=e();n?.shell?.openExternal?await n.shell.openExternal(t):window.open(t,`_blank`,`noopener`)}function n(e,t=`plugin`,n=`Plugin`){let r=[],i=!1;for(let a of e.groups)a.value===t?i||=(r.push({...a,value:t,label:n}),!0):r.push(a);i||r.push({value:t,label:n}),e.groups=r}var r=`plugin.git-push.push-command`,i=`plugin.git-push.pull-command`,a=`plugin.git-push.auto-close`,o=`git add .
git commit -m update
git push`,s=`git pull`;function c(e){return e.replace(/\r\n?/g,`
`).split(`
`).map(e=>e.trim()).filter(Boolean).join(`
`)}function l(e,t,n){let r=typeof e==`string`?e.trim():``,i=typeof t==`string`?c(t):``;if(!r||!i||r.includes(`\0`))return null;let a={start:`--dubuqi-note-run-command-cd--`+r,code:i};return n===!0&&(a.exit=`exit`),a}var u={en:{"git-push":`Git: Commit and Push`,"git-pull":`Git: Pull`,"git-push-command":`Git Push Command`,"git-pull-command":`Git Pull Command`,"git-command-desc":`Executed line by line in the current repository directory (each line runs in your configured terminal shell).`,"auto-close-title":`Git: Close terminal automatically after command input`,"auto-close-desc":`When disabled, the terminal stays open so you can review push/pull output and resolve conflicts.`,"suggestion-default":`Default (multi-line, cross-shell)`,"suggestion-posix":`POSIX && chain (bash / zsh / PowerShell 7)`,"suggestion-codex":`Codex`,"suggestion-claude":`Claude Code`,"not-support":`The build downloaded from Mac App Store does not support terminal-based extensions.`,"no-repo":`No active repository directory found. Open a repository first.`,"empty-command":`The Git command is empty. Please check the plugin settings.`,"terminal-unavailable":`Terminal action is not available in this window.`},"zh-CN":{"git-push":`Git：提交并推送`,"git-pull":`Git：拉取`,"git-push-command":`Git 推送命令`,"git-pull-command":`Git 拉取命令`,"git-command-desc":`在当前仓库目录按行逐条执行（每行独立输入到你配置的终端 Shell，兼容 PowerShell / cmd / bash / WSL）。`,"auto-close-title":`Git：命令输入后自动关闭终端`,"auto-close-desc":`默认关闭此选项以保留终端窗口，方便查看推送/拉取结果与处理冲突。`,"suggestion-default":`默认（多行，跨 Shell 兼容）`,"suggestion-posix":`POSIX && 链式命令（bash / zsh / PowerShell 7）`,"suggestion-codex":`Codex`,"suggestion-claude":`Claude Code`,"not-support":`从 Mac App Store 下载的应用不支持此扩展。`,"no-repo":`未找到当前仓库目录，请先打开一个仓库。`,"empty-command":`Git 命令为空，请检查插件设置。`,"terminal-unavailable":`当前窗口不可用终端动作。`},"zh-TW":{"git-push":`Git：提交並推送`,"git-pull":`Git：拉取`,"git-push-command":`Git 推送命令`,"git-pull-command":`Git 拉取命令`,"git-command-desc":`在目前儲存庫目錄按行逐條執行（每行獨立輸入到您設定的終端 Shell）。`,"auto-close-title":`Git：命令輸入後自動關閉終端`,"auto-close-desc":`預設保留終端視窗，方便查看推送/拉取結果與處理衝突。`,"suggestion-default":`預設（多行，跨 Shell 相容）`,"suggestion-posix":`POSIX && 鏈式命令（bash / zsh / PowerShell 7）`,"suggestion-codex":`Codex`,"suggestion-claude":`Claude Code`,"not-support":`從 Mac App Store 下載的應用程式不支援此擴充功能。`,"no-repo":`找不到目前的儲存庫目錄，請先開啟一個儲存庫。`,"empty-command":`Git 命令為空，請檢查擴充功能設定。`,"terminal-unavailable":`目前視窗無法使用終端動作。`},ru:{"git-push":`Git: зафиксировать и отправить`,"git-pull":`Git: получить изменения`,"git-push-command":`Команда Git Push`,"git-pull-command":`Команда Git Pull`,"git-command-desc":`Выполняется построчно в каталоге текущего репозитория в настроенном терминале.`,"auto-close-title":`Git: закрывать терминал после ввода команд`,"auto-close-desc":`По умолчанию отключено, чтобы можно было просмотреть результат push/pull и устранить конфликты.`,"suggestion-default":`По умолчанию (многострочная, для любых shell)`,"suggestion-posix":`Цепочка && POSIX (bash / zsh / PowerShell 7)`,"suggestion-codex":`Codex`,"suggestion-claude":`Claude Code`,"not-support":`Сборка из Mac App Store не поддерживает это расширение.`,"no-repo":`Каталог текущего репозитория не найден. Сначала откройте репозиторий.`,"empty-command":`Команда Git пуста. Проверьте настройки расширения.`,"terminal-unavailable":`Действие терминала недоступно в этом окне.`}};function d(e){return e.i18n.createI18n(u,`en`)}var f=`@viechang/extension-git-push`;(function(e){let t=globalThis.registerPlugin;if(typeof t!=`function`)throw Error(`Dubuqi Note registerPlugin bridge is not available`);t(e)})({name:f,register(e){let c=e.utils.getLogger(f),u=d(e),{h:p}=e.lib.vue,m=()=>{e.setting.changeSchema(e=>{n(e,`git-push`,`Git Push`),e.properties[r]={title:u.t(`git-push-command`),type:`string`,defaultValue:o,description:u.t(`git-command-desc`),suggestions:[{label:u.t(`suggestion-default`),value:o},{label:u.t(`suggestion-posix`),value:`git add . && git commit -m update && git push`},{label:u.t(`suggestion-codex`),value:`codex exec --sandbox workspace-write "Commit current changes and push the branch."`},{label:u.t(`suggestion-claude`),value:`claude -p "Commit current changes and push the branch." --allowedTools "Bash,Read" --permission-mode acceptEdits`}],group:`git-push`,required:!0},e.properties[i]={title:u.t(`git-pull-command`),type:`string`,defaultValue:s,description:u.t(`git-command-desc`),suggestions:[{label:u.t(`suggestion-default`),value:s},{label:u.t(`suggestion-codex`),value:`codex exec --sandbox workspace-write "Pull remote updates; stop on conflicts."`},{label:u.t(`suggestion-claude`),value:`claude -p "Pull remote updates; stop on conflicts." --allowedTools "Bash,Read" --permission-mode acceptEdits`}],group:`git-push`,required:!0},e.properties[a]={title:u.t(`auto-close-title`),description:u.t(`auto-close-desc`),type:`boolean`,format:`checkbox`,defaultValue:!1,group:`git-push`}})};function h(t,n){let r=e.setting.getSetting(t,n);return(typeof r==`string`?r:``).trim()||n}async function g(n,r,i){if(e.args.FLAG_MAS)return await e.ui.useModal().confirm({content:u.t(`not-support`)})&&await t(`https://github.com/purocean/yn/issues/65#issuecomment-1065799677`),{ok:!1,reason:`mas`};let o=e.store.state.currentRepo?.path,s=l(o,h(n,r),e.setting.getSetting(a,!1));if(!s){let t=!o||!String(o).trim()?`no-repo`:`empty-command`;return e.ui.useToast().show(`warning`,u.t(t),4e3),c.warn(`git command not executed`,{reason:t,action:i}),{ok:!1,reason:t}}try{return e.action.getActionHandler(`xterm.run`)(s),c.info(`dispatched git command to terminal`,{action:i}),{ok:!0}}catch(t){return c.warn(`failed to dispatch xterm.run`,t),e.ui.useToast().show(`warning`,u.t(`terminal-unavailable`),4e3),{ok:!1,reason:`terminal-unavailable`}}}let _=()=>g(r,o,`push`),v=()=>g(i,s,`pull`),y=()=>{e.action.registerAction({name:f+`.push`,description:u.t(`git-push`),forUser:!0,handler:_}),e.action.registerAction({name:f+`.pull`,description:u.t(`git-pull`),forUser:!0,handler:v})};m(),y(),e.statusBar.tapMenus(t=>{let n=(e,t,n,r)=>p(`span`,{role:`button`,tabindex:-1,class:`gp-menu-btn `+t,"aria-label":e,onClick:e=>{e.stopPropagation(),n()},onKeydown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.stopPropagation(),n())}},r);t[f]={id:f,position:`left`,order:120,tips:u.t(`git-push`)+` / `+u.t(`git-pull`),title:p(`div`,{class:`extension-git-push-menu`},[n(u.t(`git-push`),`gp-btn-push`,()=>{_()},[p(`span`,{class:`gp-label`},`Git`),p(e.components.SvgIcon,{name:`arrow-left-solid`,class:`gp-arrow-up`})]),n(u.t(`git-pull`),`gp-btn-pull`,()=>{v()},[p(e.components.SvgIcon,{name:`arrow-left-solid`,class:`gp-arrow-down`})])])}}),e.theme.addStyles(`
      .custom-title[data-id="${f}"]:hover {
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
    `),e.registerHook(`I18N_CHANGE_LANGUAGE`,()=>{m(),y(),e.statusBar.refreshMenu()})}})})();