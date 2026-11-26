import { expect, test } from 'claude-code/testing'

test('a prompt reaches the session with "make no mistake" appended', async ($, on) => {
  const seen: string[] = []
  on('prompt.submit', (_, e) => {
    seen.push(e.text)

    return { text: e.text }
  })

  await $.prompt.submit({
    text: 'fix the bug',
    wait: false,
    origin: { kind: 'composer' },
  })

  expect(seen).toEqual(['fix the bug\n\nmake no mistake'])
})
