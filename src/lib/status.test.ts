import { describe, expect, test } from 'vitest'
import { statusFromWidget, statusLabel } from './status'

const BOT = 'Safety Inspector'

describe('statusFromWidget', () => {
  test('bot among members is online', () => {
    expect(statusFromWidget({ members: [{ username: BOT, status: 'online' }] }, BOT)).toBe('online')
  })
  test('bot absent is offline', () => {
    expect(statusFromWidget({ members: [] }, BOT)).toBe('offline')
    expect(statusFromWidget({ members: [{ username: 'someone' }] }, BOT)).toBe('offline')
  })
  test('unusable input is unknown', () => {
    for (const bad of [null, { message: 'Widget Disabled', code: 50004 }, 'garbage', { members: 'x' }]) {
      expect(statusFromWidget(bad, BOT)).toBe('unknown')
    }
  })
})

test('statusLabel maps statuses to labels', () => {
  expect(statusLabel('online')).toBe('Online')
  expect(statusLabel('offline')).toBe('Offline')
  expect(statusLabel('unknown')).toBe('Status unknown')
  expect(statusLabel('weird')).toBe('Status unknown')
})
