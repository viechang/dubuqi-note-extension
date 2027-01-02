import { ensureSettingGroup, registerPlugin } from './host'
import { createMarkdownItPlugin } from './kroki'
import { defaultKrokiImgUrl, KROKI_TYPES, localKrokiExampleUrl, settingKeyKrokiUrl } from './kroki-core'
import { createKrokiI18n } from './i18n'

const extensionId = __EXTENSION_ID__

const typeChoices = KROKI_TYPES.join(',')

const textFormatA = `\`\`\`\${2:js}
// --kroki-- \${1|${typeChoices}|}
\${3:{ signal: [
  { name: "clk",         wave: "p.....|..." \\},
  { name: "Data",        wave: "x.345x|=.x", data: ["head", "body", "tail", "data"] \\},
  { name: "Request",     wave: "0.1..0|1.0" \\},
  {\\},
  { name: "Acknowledge", wave: "1.....|01." \\}
]\\}}
\`\`\``

const textFormatB = `\`\`\`kroki
\${1|${typeChoices}|}
\${2:{ signal: [
  { name: "clk",         wave: "p.....|..." \\},
  { name: "Data",        wave: "x.345x|=.x", data: ["head", "body", "tail", "data"] \\},
  { name: "Request",     wave: "0.1..0|1.0" \\},
  {\\},
  { name: "Acknowledge", wave: "1.....|01." \\}
]\\}}
\`\`\``

registerPlugin({
  name: extensionId,
  register (ctx) {
    const i18n = createKrokiI18n(ctx)

    ctx.markdown.registerPlugin(createMarkdownItPlugin(ctx))

    ctx.editor.tapSimpleCompletionItems((items) => {
      /* eslint-disable no-template-curly-in-string */
      items.push(
        { language: 'markdown', label: i18n.t('completion-a'), insertText: textFormatA, block: true },
        { language: 'markdown', label: i18n.t('completion-b'), insertText: textFormatB, block: true },
      )
    })

    const applySchema = () => {
      ctx.setting.changeSchema((schema) => {
        ensureSettingGroup(schema, 'plugin', 'Plugin')
        schema.properties[settingKeyKrokiUrl] = {
          title: i18n.t('kroki.image-url'),
          type: 'string',
          defaultValue: defaultKrokiImgUrl,
          description: i18n.t('kroki.image-url-desc'),
          suggestions: [
            { label: defaultKrokiImgUrl, value: defaultKrokiImgUrl },
            { label: localKrokiExampleUrl, value: localKrokiExampleUrl },
          ],
          group: 'plugin',
          required: true,
        }
      })
    }

    applySchema()
    ctx.registerHook('I18N_CHANGE_LANGUAGE', applySchema)
  },
})
