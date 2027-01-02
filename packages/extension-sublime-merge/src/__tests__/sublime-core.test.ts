import { describe, expect, it } from 'vitest'
import { cleanBridgeErrorMessage } from '../sublime-core'

describe('cleanBridgeErrorMessage', () => {
  it('strips Electron IPC method wrapper and nested Error prefixes', () => {
    const raw = "Error invoking remote method 'yn:extensions:open-in-sublime-merge': Error: spawn smerge-missing-e2e-binary-xyz ENOENT"
    expect(cleanBridgeErrorMessage(raw)).toBe('spawn smerge-missing-e2e-binary-xyz ENOENT')
  })

  it('handles Error instances, repeated Error prefixes and empty values', () => {
    expect(cleanBridgeErrorMessage(new Error("Error invoking remote method 'x': Error: ENOENT"))).toBe('ENOENT')
    expect(cleanBridgeErrorMessage('Error: Error: custom failure')).toBe('custom failure')
    expect(cleanBridgeErrorMessage('')).toBe('Unknown error')
    expect(cleanBridgeErrorMessage(undefined)).toBe('Unknown error')
  })
})
