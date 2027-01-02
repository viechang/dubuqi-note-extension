/**
 * 本地 highlight.js 浏览器打包入口（供 /embed/ 预置 window.hljs，替代 markmap-lib 的 jsDelivr 回退脚本）。
 * highlight.js v11 npm 包不再附带预构建 build/highlight.min.js，这里从官方 ESM 子路径打包核心 + 常用语言。
 * 入口仅导出 default（hljs 实例），Vite IIFE 直接赋值 window.hljs = hljs。
 */
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import python from 'highlight.js/lib/languages/python'
import bash from 'highlight.js/lib/languages/bash'
import json from 'highlight.js/lib/languages/json'
import css from 'highlight.js/lib/languages/css'
import xml from 'highlight.js/lib/languages/xml'
import java from 'highlight.js/lib/languages/java'
import c from 'highlight.js/lib/languages/c'
import cpp from 'highlight.js/lib/languages/cpp'
import csharp from 'highlight.js/lib/languages/csharp'
import go from 'highlight.js/lib/languages/go'
import rust from 'highlight.js/lib/languages/rust'
import sql from 'highlight.js/lib/languages/sql'
import yaml from 'highlight.js/lib/languages/yaml'
import markdown from 'highlight.js/lib/languages/markdown'
import ini from 'highlight.js/lib/languages/ini'
import diff from 'highlight.js/lib/languages/diff'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import ruby from 'highlight.js/lib/languages/ruby'
import php from 'highlight.js/lib/languages/php'
import swift from 'highlight.js/lib/languages/swift'
import kotlin from 'highlight.js/lib/languages/kotlin'
import lua from 'highlight.js/lib/languages/lua'

const langs = [
  ['javascript', javascript], ['typescript', typescript], ['python', python], ['bash', bash],
  ['json', json], ['css', css], ['xml', xml], ['java', java], ['c', c], ['cpp', cpp],
  ['csharp', csharp], ['go', go], ['rust', rust], ['sql', sql], ['yaml', yaml], ['markdown', markdown],
  ['ini', ini], ['diff', diff], ['dockerfile', dockerfile], ['ruby', ruby], ['php', php],
  ['swift', swift], ['kotlin', kotlin], ['lua', lua],
]

for (const [name, fn] of langs) {
  hljs.registerLanguage(name, fn)
}

hljs.registerAliases(['js', 'jsx', 'mjs', 'cjs'], { languageName: 'javascript' })
hljs.registerAliases(['ts', 'tsx', 'mts', 'cts'], { languageName: 'typescript' })
hljs.registerAliases(['py', 'gyp'], { languageName: 'python' })
hljs.registerAliases(['sh', 'zsh', 'shell'], { languageName: 'bash' })
hljs.registerAliases(['html', 'xhtml', 'svg', 'vue'], { languageName: 'xml' })
hljs.registerAliases(['yml'], { languageName: 'yaml' })
hljs.registerAliases(['md', 'mkdown'], { languageName: 'markdown' })
hljs.registerAliases(['cs', 'dotnet'], { languageName: 'csharp' })
hljs.registerAliases(['rs'], { languageName: 'rust' })
hljs.registerAliases(['golang'], { languageName: 'go' })
hljs.registerAliases(['toml'], { languageName: 'ini' })

export default hljs
