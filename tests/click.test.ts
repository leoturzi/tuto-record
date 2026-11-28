import { describe, expect, it } from 'vitest'
import { inDip, toClick } from '../src/main/click'

describe('toClick', () => {
  it('turns a left-button press into a Click', () => {
    expect(toClick({ x: 10, y: 20, button: 1 }, 1234)).toEqual({ x: 10, y: 20, time: 1234 })
  })

  it.each([2, 3, 4, 5, 0, undefined, null, '1'])('ignores button %j', (button) => {
    expect(toClick({ x: 1, y: 1, button }, 0)).toBeNull()
  })
})

describe('inDip', () => {
  it('converts the position with the given function and keeps the time', () => {
    // A 150% display: the hook's physical pixels are 1.5 times the points.
    const toDip = (p: { x: number; y: number }): { x: number; y: number } => ({
      x: p.x / 1.5,
      y: p.y / 1.5
    })
    expect(inDip({ x: 300, y: 150, time: 42 }, toDip)).toEqual({ x: 200, y: 100, time: 42 })
  })

  it('leaves the Click as it is with the identity', () => {
    expect(inDip({ x: 300, y: 150, time: 42 }, (p) => p)).toEqual({ x: 300, y: 150, time: 42 })
  })

  it('does not change the Click it is given', () => {
    const click = { x: 3, y: 3, time: 1 }
    inDip(click, () => ({ x: 9, y: 9 }))
    expect(click).toEqual({ x: 3, y: 3, time: 1 })
  })
})
