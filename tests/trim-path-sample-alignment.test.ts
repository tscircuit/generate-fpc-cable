import { expect, test } from "bun:test"
import { createFpcCableGeometry } from "../lib"

test("trims coverlay cleanly when exposedContactLength aligns with an interior path sample", () => {
  const geometry = createFpcCableGeometry({
    start: [0, 0, 0],
    end: [14.4, 0, 0],
    wireCount: 8,
    pitch: 1,
  })

  expect(geometry.coverlay.compact.positions.length).toBeGreaterThan(0)
  expect(
    geometry.coverlay.compact.positions.every((coord) =>
      Number.isFinite(coord),
    ),
  ).toBe(true)
})
