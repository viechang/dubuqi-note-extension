import { describe, expect, it } from 'vitest'
import { buildXtermRunPayload, CD_COMMAND_PREFIX, defaultPushCommand, normalizeCommandLines } from '../commands'

describe('git-push commands', () => {
  it('builds cross-shell multi-line default push command without &&', () => {
    expect(defaultPushCommand).not.toContain('&&')
    const lines = defaultPushCommand.split('\n')
    expect(lines).toHaveLength(3)
  })

  it('builds xterm.run payload with host CD protocol and no auto exit by default', () => {
    const payload = buildXtermRunPayload('C:\\Users\\me\\repo with space', 'git add .\r\ngit commit -m "x"\r\n\r\n', false)
    expect(payload).toEqual({
      start: CD_COMMAND_PREFIX + 'C:\\Users\\me\\repo with space',
      code: 'git add .\ngit commit -m "x"',
    })
    expect(payload && 'exit' in payload).toBe(false)
  })

  it('only adds exit when autoClose is explicitly true', () => {
    expect(buildXtermRunPayload('/repo', 'git pull', true)?.exit).toBe('exit')
    expect(buildXtermRunPayload('/repo', 'git pull', 'true')?.exit).toBeUndefined()
  })

  it('rejects empty repo path, NUL byte or empty command', () => {
    expect(buildXtermRunPayload('', 'git push', false)).toBeNull()
    expect(buildXtermRunPayload('   ', 'git push', false)).toBeNull()
    expect(buildXtermRunPayload('/a\0b', 'git push', false)).toBeNull()
    expect(buildXtermRunPayload('/repo', '  \n  ', false)).toBeNull()
  })

  it('normalizes CRLF command lines', () => {
    expect(normalizeCommandLines('  git status \r\n\r\n git push \n')).toBe('git status\ngit push')
  })
})
