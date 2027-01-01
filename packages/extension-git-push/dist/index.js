(function(){"use strict";typeof SuppressedError=="function"&&SuppressedError;function f(e){globalThis.registerPlugin(e)}const o="@viechang/extension-git-push",i="git add . && git commit -m update && git push",a="git pull",C='codex exec --sandbox workspace-write "Commit current changes and push the branch."',E='claude -p "Commit current changes and push the branch." --allowedTools "Bash,Read" --permission-mode acceptEdits',x='codex exec --sandbox workspace-write "Pull remote updates; stop on conflicts."',P='claude -p "Pull remote updates; stop on conflicts." --allowedTools "Bash,Read" --permission-mode acceptEdits',l="plugin.git-push.push-command",r="plugin.git-push.pull-command";f({name:o,register(e){const t=e.i18n.createI18n({en:{"git-push":"Git Push","git-pull":"Git Pull","git-push-command":"Git Push Command","git-pull-command":"Git Pull Command","git-command-desc":"Run in the current repository directory.","suggestion-default":"Default","suggestion-codex":"Codex","suggestion-claude":"Claude Code","not-support":"Yank Note downloaded from the Mac Apple Store does not support this extension."},"zh-CN":{"git-push":"Git \u63A8\u9001","git-pull":"Git \u62C9\u53D6","git-push-command":"Git \u63A8\u9001\u547D\u4EE4","git-pull-command":"Git \u62C9\u53D6\u547D\u4EE4","git-command-desc":"\u5728\u5F53\u524D\u4ED3\u5E93\u76EE\u5F55\u4E2D\u6267\u884C\u3002","suggestion-default":"\u9ED8\u8BA4","suggestion-codex":"Codex","suggestion-claude":"Claude Code","not-support":"\u4ECE Mac Apple Store \u4E2D\u4E0B\u8F7D\u7684\u5E94\u7528\u4E0D\u652F\u6301\u6B64\u62D3\u5C55\u3002"}});e.setting.changeSchema(n=>{n.groups.some(u=>u.value==="plugin")||n.groups.push({value:"plugin",label:"Plugin"}),n.properties[l]={title:t.t("git-push-command"),type:"string",defaultValue:i,description:t.t("git-command-desc"),suggestions:[{label:t.t("suggestion-default"),value:i},{label:t.t("suggestion-codex"),value:C},{label:t.t("suggestion-claude"),value:E}],group:"plugin",required:!0},n.properties[r]={title:t.t("git-pull-command"),type:"string",defaultValue:a,description:t.t("git-command-desc"),suggestions:[{label:t.t("suggestion-default"),value:a},{label:t.t("suggestion-codex"),value:x},{label:t.t("suggestion-claude"),value:P}],group:"plugin",required:!0}});function d(n,u){return e.setting.getSetting(n,u).trim()||u}async function p(n){if(e.args.FLAG_MAS){await e.ui.useModal().confirm({content:t.t("not-support")})&&window.open("https://github.com/purocean/yn/issues/65#issuecomment-1065799677");return}const u=e.store.state.currentRepo,m=u&&u.path;if(m){let h=`pushd "${m}" && ${n}`;e.store.state.showXterm||(h+=" && exit"),e.action.getActionHandler("xterm.run")(h)}}function g(){p(d(l,i))}function c(){p(d(r,a))}e.action.registerAction({name:o+".push",description:t.t("git-push"),forUser:!0,handler:g}),e.action.registerAction({name:o+".pull",description:t.t("git-pull"),forUser:!0,handler:c});const{h:s}=e.lib.vue;e.statusBar.tapMenus(n=>{n[o]={id:o,position:"left",title:s("div",{class:"extension-git-push-menu"},[s("span",{style:"padding-left: 4px;",onClick:g,title:t.t("git-push")},["Git",s(e.components.SvgIcon,{width:"11px",name:"arrow-left-solid",style:"transform: rotate(90deg)"})]),s("span",{style:"padding-right: 2px;",onClick:c,title:t.t("git-pull")},[s(e.components.SvgIcon,{width:"11px",name:"arrow-left-solid",style:"transform: rotate(-90deg)"})])])}}),e.theme.addStyles(`
      .custom-title[data-id="@viechang/extension-git-push"]:hover {
        background: unset;
      }

      .extension-git-push-menu,
      .extension-git-push-menu > span {
        display: flex;
        align-items: center;
      }

      .extension-git-push-menu > span {
        cursor: pointer;
      }

      .extension-git-push-menu > span > .svg-icon {
        margin: 0 2px;
      }

      .extension-git-push-menu > span:hover  {
        background: rgba(255, 255, 255, 0.1);
      }
    `)}})})();
