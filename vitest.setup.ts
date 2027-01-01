import { expect, vi } from 'vitest'
import * as matchers from 'jest-extended'

expect.extend(matchers)

// Add browser globals for testing
if (typeof globalThis.CloseEvent === 'undefined') {
  globalThis.CloseEvent = class CloseEvent extends Event {
    code: number
    reason: string
    wasClean: boolean

    constructor(type: string, init?: { code?: number; reason?: string; wasClean?: boolean }) {
      super(type)
      this.code = init?.code ?? 1000
      this.reason = init?.reason ?? ''
      this.wasClean = init?.wasClean ?? true
    }
  } as typeof CloseEvent
}

if (typeof globalThis.MessageEvent === 'undefined') {
  globalThis.MessageEvent = class MessageEvent extends Event {
    data: unknown

    constructor(type: string, init?: { data?: unknown }) {
      super(type)
      this.data = init?.data
    }
  } as typeof MessageEvent
}
