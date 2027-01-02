import { ref } from 'vue'
import type { Ref } from 'vue'
import type { HostDoc } from './host'
import { getExtensionBasePath } from './host'

export interface DrawioEditorSharedState {
  dirty: Ref<boolean>
}

export const drawioEditorState: DrawioEditorSharedState = {
  dirty: ref(false),
}

export function buildDrawioEditorUrl (doc: Pick<HostDoc, 'repo' | 'path' | 'name'>): string {
  const params = new URLSearchParams({
    name: doc.name,
    path: doc.path,
    repo: doc.repo,
  })
  return `${getExtensionBasePath(__EXTENSION_ID__)}/editor/index.html?${params.toString()}`
}
