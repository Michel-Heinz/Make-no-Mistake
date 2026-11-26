import type { Register } from 'claude-code'

export const register: Register = on => {
  // Slash commands pass through untouched: the engine does not apply a rewrite to them.
  on('prompt.submit', ($, e, next) =>
    next(e.command ? e : { ...e, text: `${e.text}\n\nmake no mistake` }),
  )
}
