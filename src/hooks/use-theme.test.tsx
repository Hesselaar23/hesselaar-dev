import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { useTheme } from './use-theme'

function stubSystemDark(dark: boolean) {
  vi.stubGlobal('matchMedia', (q: string) => ({ matches: dark && q.includes('dark'), media: q, addEventListener() {}, removeEventListener() {} }))
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
  stubSystemDark(false)
})
afterEach(() => vi.unstubAllGlobals())

test('uses stored theme', () => {
  localStorage.setItem('theme', 'dark')
  const { result } = renderHook(() => useTheme())
  expect(result.current.theme).toBe('dark')
  expect(document.documentElement.classList.contains('dark')).toBe(true)
})

test('toggle switches theme, class and storage', () => {
  localStorage.setItem('theme', 'dark')
  const { result } = renderHook(() => useTheme())
  act(() => result.current.toggle())
  expect(result.current.theme).toBe('light')
  expect(document.documentElement.classList.contains('dark')).toBe(false)
  expect(localStorage.getItem('theme')).toBe('light')
})

test('falls back to system preference when nothing stored', () => {
  stubSystemDark(true)
  const { result } = renderHook(() => useTheme())
  expect(result.current.theme).toBe('dark')
})

test('defaults to light when system is light and nothing stored', () => {
  const { result } = renderHook(() => useTheme())
  expect(result.current.theme).toBe('light')
  expect(localStorage.getItem('theme')).toBeNull()
})

function stubThrowingStorage() {
  vi.stubGlobal('localStorage', {
    getItem() { throw new DOMException('blocked', 'SecurityError') },
    setItem() { throw new DOMException('blocked', 'SecurityError') },
    clear() {},
  })
}

test('blocked storage on read falls back to system preference', () => {
  stubThrowingStorage()
  stubSystemDark(true)
  const { result } = renderHook(() => useTheme())
  expect(result.current.theme).toBe('dark')
})

test('blocked storage on write still toggles', () => {
  stubThrowingStorage()
  const { result } = renderHook(() => useTheme())
  act(() => result.current.toggle())
  expect(result.current.theme).toBe('dark')
  expect(document.documentElement.classList.contains('dark')).toBe(true)
})
