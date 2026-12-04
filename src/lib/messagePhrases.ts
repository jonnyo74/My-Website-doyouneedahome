// One-tap phrases for a message box: each sits on its own line, so adding and
// removing one never disturbs what the visitor typed.

const NL = String.fromCharCode(10)

export function hasPhrase(message: string, phrase: string): boolean {
  return message.split(NL).includes(phrase)
}

export function togglePhrase(message: string, phrase: string): string {
  if (hasPhrase(message, phrase)) return message.split(NL).filter((l) => l !== phrase).join(NL)
  return message.trim() ? `${message.replace(/\s+$/, '')}${NL}${phrase}` : phrase
}
